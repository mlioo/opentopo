const WEATHER_TTL_MS = 20 * 60 * 1000;
const WEATHER_ENDPOINT = "https://api.open-meteo.com/v1/forecast";
const WEATHER_CACHE_PREFIX = "opentopo-weather:v2:";
const weatherCache = new Map();
let weatherRequestId = 0;
let weatherAbort = null;

function escapeWeatherHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function weatherCacheKey(coordinates) {
  return `${Number(coordinates.lat).toFixed(4)},${Number(coordinates.lng).toFixed(4)}`;
}

function readStoredWeather(key) {
  try {
    const raw = sessionStorage.getItem(`${WEATHER_CACHE_PREFIX}${key}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.fetchedAt || Date.now() - parsed.fetchedAt > WEATHER_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStoredWeather(key, value) {
  try {
    sessionStorage.setItem(`${WEATHER_CACHE_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Ignore quota or private-mode storage failures.
  }
}

function weatherCacheIsComplete(forecast) {
  return Boolean(forecast?.yesterday && forecast?.days?.length >= 2 && forecast?.hours?.length >= 48);
}

function cachedWeather(coordinates) {
  if (!coordinates || !Number.isFinite(coordinates.lat) || !Number.isFinite(coordinates.lng)) return null;
  const key = weatherCacheKey(coordinates);
  const memory = weatherCache.get(key);
  if (memory && Date.now() - memory.fetchedAt <= WEATHER_TTL_MS && weatherCacheIsComplete(memory)) return memory;
  const stored = readStoredWeather(key);
  if (stored && weatherCacheIsComplete(stored)) {
    weatherCache.set(key, stored);
    return stored;
  }
  return null;
}

function weatherKind(code) {
  const value = Number(code);
  if (value === 0) return "clear";
  if (value === 1) return "mainlyClear";
  if (value === 2) return "partlyCloudy";
  if (value === 3) return "overcast";
  if (value === 45 || value === 48) return "fog";
  if (value >= 51 && value <= 57) return "drizzle";
  if (value >= 61 && value <= 67) return "rain";
  if (value >= 71 && value <= 77) return "snow";
  if (value >= 80 && value <= 82) return "showers";
  if (value === 85 || value === 86) return "snow";
  if (value >= 95) return "thunder";
  return "unknown";
}

function weatherIconSvg(kind) {
  const common = `viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`;
  if (kind === "clear" || kind === "mainlyClear") {
    return `<svg ${common}><circle cx="12" cy="12" r="4"></circle><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6"></path></svg>`;
  }
  if (kind === "partlyCloudy") {
    return `<svg ${common}><path d="M8 16.5h8.2a3.3 3.3 0 0 0 .3-6.6 4.6 4.6 0 0 0-8.8-1.2A3.4 3.4 0 0 0 8 16.5Z"></path><path d="M8.2 7.2A3.4 3.4 0 0 1 12 4.6"></path></svg>`;
  }
  if (kind === "fog") {
    return `<svg ${common}><path d="M4 10h16M6 14h12M5 18h14"></path></svg>`;
  }
  if (kind === "drizzle" || kind === "rain" || kind === "showers" || kind === "thunder") {
    return `<svg ${common}><path d="M7.5 15.5h8.4a3.4 3.4 0 0 0 .3-6.8 4.7 4.7 0 0 0-9-1.3A3.5 3.5 0 0 0 7.5 15.5Z"></path><path d="M9 18.2v1.6M12 18.2v1.6M15 18.2v1.6"></path></svg>`;
  }
  if (kind === "snow") {
    return `<svg ${common}><path d="M12 4v16M6.5 7.5 17.5 16.5M17.5 7.5 6.5 16.5"></path></svg>`;
  }
  return `<svg ${common}><path d="M7.5 16h8.6a3.4 3.4 0 0 0 .3-6.8 4.8 4.8 0 0 0-9.1-1.2A3.5 3.5 0 0 0 7.5 16Z"></path></svg>`;
}

function formatTemp(value) {
  if (!Number.isFinite(value)) return "—";
  return `${Math.round(value)}°`;
}

function formatPercent(value) {
  if (!Number.isFinite(value)) return "—";
  return `${Math.round(value)}%`;
}

function formatRainMm(value) {
  if (!Number.isFinite(value)) return "—";
  const rounded = value >= 10 ? Math.round(value) : Math.round(value * 10) / 10;
  return `${rounded} mm`;
}

function dayIsWet(day) {
  return (Number(day?.rainMm) || 0) >= 0.5 || (Number(day?.rainChance) || 0) >= 40;
}

function dayRained(day) {
  return (Number(day?.rainMm) || 0) >= 0.5;
}

function tokyoDate(offsetDays = 0) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date(Date.now() + offsetDays * 86400000));
}

function readDailyDay(daily, date) {
  const index = (daily.time ?? []).indexOf(date);
  if (index < 0) return null;
  return {
    date,
    code: daily.weather_code?.[index],
    high: daily.temperature_2m_max?.[index],
    low: daily.temperature_2m_min?.[index],
    rainChance: daily.precipitation_probability_max?.[index],
    rainMm: daily.precipitation_sum?.[index],
    humidity: daily.relative_humidity_2m_mean?.[index]
  };
}

function readHours(payload) {
  const hourly = payload?.hourly ?? {};
  return (hourly.time ?? []).map((time, index) => ({
    t: time,
    temp: hourly.temperature_2m?.[index],
    rain: hourly.precipitation?.[index]
  }));
}

function normalizeForecast(payload) {
  const daily = payload?.daily ?? {};
  const yesterday = readDailyDay(daily, tokyoDate(-1));
  const today = readDailyDay(daily, tokyoDate(0));
  const tomorrow = readDailyDay(daily, tokyoDate(1));
  const days = [today, tomorrow].filter(Boolean);

  return {
    fetchedAt: Date.now(),
    current: payload?.current ? {
      temp: payload.current.temperature_2m,
      humidity: payload.current.relative_humidity_2m,
      code: payload.current.weather_code,
      precip: payload.current.precipitation
    } : null,
    yesterday,
    days,
    hours: readHours(payload)
  };
}

async function fetchAreaWeather(coordinates, signal) {
  const params = new URLSearchParams({
    latitude: String(coordinates.lat),
    longitude: String(coordinates.lng),
    current: "temperature_2m,relative_humidity_2m,weather_code,precipitation",
    hourly: "temperature_2m,precipitation",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,relative_humidity_2m_mean",
    timezone: "Asia/Tokyo",
    past_days: "1",
    forecast_days: "2"
  });
  const response = await fetch(`${WEATHER_ENDPOINT}?${params}`, { signal });
  if (!response.ok) throw new Error("weather-http");
  const forecast = normalizeForecast(await response.json());
  if (!forecast.yesterday || forecast.days.length < 2) throw new Error("weather-empty");
  const key = weatherCacheKey(coordinates);
  weatherCache.set(key, forecast);
  writeStoredWeather(key, forecast);
  return forecast;
}

function yesterdayRainText(day, t) {
  if (!Number.isFinite(day?.rainMm)) return "—";
  return dayRained(day) ? formatRainMm(day.rainMm) : t("weather.noRain");
}

function weatherMapUrl(coordinates) {
  const lat = Number(coordinates.lat).toFixed(4);
  const lng = Number(coordinates.lng).toFixed(4);
  return `https://maps.open-meteo.com/?variable=precipitation#10/${lat}/${lng}`;
}

function weatherMapLink(coordinates, t) {
  if (!coordinates || !Number.isFinite(coordinates.lat) || !Number.isFinite(coordinates.lng)) return "";
  return `<a href="${weatherMapUrl(coordinates)}" target="_blank" rel="noopener noreferrer">${t("weather.map")}</a>`;
}

function weatherNote(forecast, t) {
  const yesterdayWet = dayRained(forecast.yesterday);
  const forecastWet = dayIsWet(forecast.days[0]) || dayIsWet(forecast.days[1]);
  if (yesterdayWet && forecastWet) return t("weather.wetBothNote");
  if (yesterdayWet) return t("weather.wetYesterdayNote");
  if (forecastWet) return t("weather.wetNote");
  return t("weather.referenceNote");
}

function tokyoNowStamp() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Tokyo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date()).map((part) => [part.type, part.value])
  );
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:00`;
}

function formatMonthDay(date) {
  const match = String(date ?? "").match(/^\d{4}-(\d{2})-(\d{2})$/);
  return match ? `${match[1]}/${match[2]}` : "";
}

function weatherDayLabel(date, t) {
  const name = date === tokyoDate(-1) ? t("weather.yesterday")
    : date === tokyoDate(0) ? t("weather.today")
    : date === tokyoDate(1) ? t("weather.tomorrow")
    : "";
  const monthDay = formatMonthDay(date);
  if (name && monthDay) return `${name} ${monthDay}`;
  return name || monthDay || date;
}

function formatChartRain(value) {
  if (!Number.isFinite(value) || value <= 0) return "";
  const rounded = value >= 10 ? Math.round(value) : Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function weatherRainScale(rains) {
  const max = Math.max(0, ...rains.filter(Number.isFinite));
  if (max <= 0) return { max: 1, ticks: [] };
  const step = max <= 1 ? 0.5 : max <= 3 ? 1 : max <= 8 ? 2 : 5;
  const niceMax = Math.max(step, Math.ceil((max + 0.05) / step) * step);
  const ticks = [niceMax];
  if (niceMax > step) ticks.push(niceMax / 2);
  return { max: niceMax, ticks };
}

function weatherTempScale(temps) {
  const values = temps.filter(Number.isFinite);
  const rawMin = values.length ? Math.min(...values) : 0;
  const rawMax = values.length ? Math.max(...values) : 1;
  const min = Math.floor(rawMin);
  const max = Math.max(min + 1, Math.ceil(rawMax));
  const span = max - min;
  const step = span <= 5 ? 1 : span <= 12 ? 2 : span <= 24 ? 4 : 5;
  const ticks = [max];
  for (let value = Math.floor((max - 0.001) / step) * step; value > min; value -= step) {
    if (value < max && max - value >= step * 0.6 && value - min >= step * 0.6) ticks.push(value);
  }
  if (ticks[ticks.length - 1] !== min) ticks.push(min);
  return { min, max, ticks, step };
}

function renderWeatherChart(hours, t) {
  if (!hours?.length) return "";
  const hourWidth = 28;
  const height = 188;
  const padTop = 34;
  const padBottom = 26;
  const axisWidth = 42;
  const width = hours.length * hourWidth;
  const temps = hours.map((hour) => hour.temp).filter(Number.isFinite);
  const rains = hours.map((hour) => hour.rain).filter(Number.isFinite);
  const scale = weatherTempScale(temps);
  const rainScale = weatherRainScale(rains);
  const tempSpan = Math.max(1, scale.max - scale.min);
  const plotHeight = height - padTop - padBottom;
  const rainBand = 34;
  const tempBand = plotHeight - rainBand - 16;
  const xAt = (index) => index * hourWidth + hourWidth / 2;
  const yTemp = (temp) => padTop + ((scale.max - temp) / tempSpan) * tempBand;
  const yRainBase = height - padBottom;
  const nowStamp = tokyoNowStamp();
  const nowIndex = hours.findIndex((hour) => hour.t === nowStamp);

  const grid = scale.ticks.map((tick) => {
    const y = yTemp(tick);
    const zero = tick === 0;
    return `<line class="weather-chart-grid${zero ? " is-zero" : ""}" x1="0" y1="${y}" x2="${width}" y2="${y}"></line>`;
  }).join("");

  const yRain = (rain) => yRainBase - (Math.max(0, rain) / rainScale.max) * rainBand;
  const axisTicks = [
    ...scale.ticks.map((tick) => {
      const y = yTemp(tick);
      return `<text class="weather-chart-axis-label${tick === 0 ? " is-zero" : ""}" x="${axisWidth - 6}" y="${y + 3}" text-anchor="end">${formatTemp(tick)}</text>`;
    }),
    ...rainScale.ticks.map((tick, index) => {
      const y = yRain(tick);
      const label = index === 0 ? `${formatChartRain(tick)} mm` : formatChartRain(tick);
      return `<text class="weather-chart-axis-label is-rain" x="${axisWidth - 6}" y="${y + 3}" text-anchor="end">${label}</text>`;
    })
  ].join("");

  const rainBars = hours.map((hour, index) => {
    const rain = Number(hour.rain) || 0;
    if (rain <= 0) return "";
    const barHeight = Math.max(2, (rain / rainScale.max) * rainBand);
    return `<rect class="weather-chart-rain" x="${xAt(index) - 5}" y="${yRainBase - barHeight}" width="10" height="${barHeight}" rx="2"></rect>`;
  }).join("");

  const rainLabels = hours
    .map((hour, index) => ({ index, rain: Number(hour.rain) || 0 }))
    .filter((hour) => hour.rain >= 0.2)
    .sort((a, b) => b.rain - a.rain)
    .reduce((chosen, hour) => {
      if (chosen.some((item) => Math.abs(item.index - hour.index) < 3)) return chosen;
      chosen.push(hour);
      return chosen;
    }, [])
    .map((hour) => `<text class="weather-chart-rain-label" x="${xAt(hour.index)}" y="${yRain(hour.rain) - 4}" text-anchor="middle">${formatChartRain(hour.rain)}</text>`)
    .join("");

  const points = hours
    .map((hour, index) => Number.isFinite(hour.temp) ? `${xAt(index)},${yTemp(hour.temp)}` : null)
    .filter(Boolean)
    .join(" ");

  const labels = hours.map((hour, index) => {
    const stamp = hour.t ?? "";
    const date = stamp.slice(0, 10);
    const clock = stamp.slice(11, 13);
    const hourValue = Number(clock);
    const dayStart = hourValue === 0;
    const showHour = hourValue % 3 === 0;
    const showTemp = showHour && Number.isFinite(hour.temp);
    const tempY = showTemp ? yTemp(hour.temp) : 0;
    return `
      ${dayStart ? `<line class="weather-chart-dayline" x1="${index * hourWidth}" y1="8" x2="${index * hourWidth}" y2="${height - 8}"></line>
        <text class="weather-chart-day" x="${index * hourWidth + 6}" y="12">${weatherDayLabel(date, t)}</text>` : ""}
      ${showHour ? `<text class="weather-chart-hour" x="${xAt(index)}" y="${height - 8}" text-anchor="middle">${clock}</text>` : ""}
      ${showTemp ? `<circle class="weather-chart-point" cx="${xAt(index)}" cy="${tempY}" r="3"></circle>
        <text class="weather-chart-temp" x="${xAt(index)}" y="${tempY - 11}" text-anchor="middle">${formatTemp(hour.temp)}</text>` : ""}
    `;
  }).join("");

  return `
    <div class="weather-chart-plot">
      <svg class="weather-chart-yaxis" viewBox="0 0 ${axisWidth} ${height}" width="${axisWidth}" height="${height}" aria-hidden="true">
        ${axisTicks}
      </svg>
      <div class="weather-chart-scroll" tabindex="0">
        <svg class="weather-chart-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${t("weather.chartLabel")}">
          ${grid}
          ${rainBars}
          ${rainLabels}
          <polyline class="weather-chart-line" points="${points}"></polyline>
          ${nowIndex >= 0 ? `<line class="weather-chart-now" x1="${xAt(nowIndex)}" y1="${padTop - 8}" x2="${xAt(nowIndex)}" y2="${yRainBase}"></line>
          <text class="weather-chart-now-label" x="${xAt(nowIndex) + 5}" y="12">${t("weather.now")}</text>` : ""}
          ${labels}
        </svg>
      </div>
    </div>
  `;
}

function renderWeatherDay(day, label, t, extras = "", options = {}) {
  const kind = weatherKind(day.code);
  const past = Boolean(options.past);
  const today = Boolean(options.today);
  const wet = !past && dayIsWet(day);
  const rainValue = past ? yesterdayRainText(day, t) : `${formatPercent(day.rainChance)} · ${formatRainMm(day.rainMm)}`;
  return `
    <button class="weather-day ${today ? "is-today" : ""} ${past ? "is-past" : ""} ${wet ? "is-wet" : ""}" type="button" data-weather-day="${escapeWeatherHtml(day.date)}" aria-expanded="false" aria-label="${label} ${t("weather.chartOpen")}">
      <p class="weather-day-label">${label}</p>
      <div class="weather-day-main">
        <span class="weather-icon">${weatherIconSvg(kind)}</span>
        <div>
          <strong>${formatTemp(day.high)} <span>/ ${formatTemp(day.low)}</span></strong>
          <p>${t(`weather.kind.${kind}`)}</p>
        </div>
      </div>
      ${extras}
      <dl class="weather-metrics">
        <div><dt>${t("weather.rain")}</dt><dd>${rainValue}</dd></div>
        <div><dt>${t("weather.humidity")}</dt><dd>${formatPercent(day.humidity)}</dd></div>
      </dl>
    </button>
  `;
}

function renderWeatherBody(forecast, t, coordinates) {
  const today = forecast.days[0];
  const tomorrow = forecast.days[1];
  const currentBits = [];
  if (Number.isFinite(forecast.current?.temp)) currentBits.push(`${t("weather.now")} ${formatTemp(forecast.current.temp)}`);

  return `
    <div class="weather-days">
      ${renderWeatherDay(today, weatherDayLabel(today.date, t), t, currentBits.length ? `<p class="weather-now">${currentBits.join(" · ")}</p>` : "", { today: true })}
      ${forecast.yesterday ? renderWeatherDay(forecast.yesterday, weatherDayLabel(forecast.yesterday.date, t), t, "", { past: true }) : ""}
      ${renderWeatherDay(tomorrow, weatherDayLabel(tomorrow.date, t), t)}
    </div>
    <div class="weather-chart" hidden>
      <div class="weather-chart-head">
        <p class="weather-chart-title">${t("weather.chartLabel")}</p>
        <p class="weather-chart-legend"><span class="is-temp">${t("weather.chartTemp")}</span><span class="is-rain">${t("weather.chartRain")}</span></p>
        <button class="weather-chart-close" type="button" aria-label="${t("weather.chartClose")}">×</button>
      </div>
      ${renderWeatherChart(forecast.hours, t)}
    </div>
    <p class="weather-note">${weatherNote(forecast, t)}</p>
    <p class="weather-source">${weatherMapLink(coordinates, t)}<span aria-hidden="true"> · </span><a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">${t("weather.source")}</a></p>
  `;
}

function renderWeatherPlaceholder(t, status = "loading", coordinates = null) {
  if (status === "error") {
    return `
      <div class="weather-status">
        <p>${t("weather.error")}</p>
        <button class="secondary-action" type="button" data-weather-retry>${t("weather.retry")}</button>
      </div>
      <p class="weather-source">${weatherMapLink(coordinates, t)}</p>
    `;
  }

  return `
    <div class="weather-days" aria-hidden="true">
      <article class="weather-day is-today is-loading"><p class="weather-day-label">${weatherDayLabel(tokyoDate(0), t)}</p><strong>${t("weather.loading")}</strong></article>
      <article class="weather-day is-past is-loading"><p class="weather-day-label">${weatherDayLabel(tokyoDate(-1), t)}</p><strong>${t("weather.loading")}</strong></article>
      <article class="weather-day is-loading"><p class="weather-day-label">${weatherDayLabel(tokyoDate(1), t)}</p><strong>${t("weather.loading")}</strong></article>
    </div>
  `;
}

function bindWeatherChart(body, forecast, t) {
  const panel = body.querySelector(".weather-chart");
  const scroller = panel?.querySelector(".weather-chart-scroll");
  const title = panel?.querySelector(".weather-chart-title");
  if (!panel || !scroller || !forecast?.hours?.length) return;

  const days = body.querySelector(".weather-days");
  const setOpen = (date) => {
    const buttons = [...body.querySelectorAll("[data-weather-day]")];
    buttons.forEach((button) => button.setAttribute("aria-expanded", String(button.dataset.weatherDay === date)));
    if (!date) {
      panel.hidden = true;
      if (days) days.hidden = false;
      return;
    }
    if (days) days.hidden = true;
    panel.hidden = false;
    if (title) title.textContent = `${weatherDayLabel(date, t)} · ${t("weather.chartLabel")}`;
    const index = forecast.hours.findIndex((hour) => hour.t?.startsWith(date));
    const hourWidth = scroller.scrollWidth / forecast.hours.length;
    let targetIndex = Math.max(0, index);
    if (date === tokyoDate(0)) {
      const nowIndex = forecast.hours.findIndex((hour) => hour.t === tokyoNowStamp());
      if (nowIndex >= 0) targetIndex = Math.max(index, nowIndex - 3);
    }
    requestAnimationFrame(() => {
      scroller.scrollLeft = Math.max(0, targetIndex * hourWidth);
    });
  };

  body.querySelectorAll("[data-weather-day]").forEach((button) => {
    button.addEventListener("click", () => {
      setOpen(button.dataset.weatherDay);
    });
  });

  panel.querySelector(".weather-chart-close")?.addEventListener("click", () => setOpen(""));
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen("");
  });
}

function renderAreaWeatherSection(area, t) {
  if (!area?.coordinates || !Number.isFinite(area.coordinates.lat) || !Number.isFinite(area.coordinates.lng)) return "";
  const cached = cachedWeather(area.coordinates);

  return `
    <section class="weather-section" id="areaWeather" data-area-id="${escapeWeatherHtml(area.id)}" aria-label="${t("weather.eyebrow")}" aria-live="polite">
      <div class="section-head">
        <p class="eyebrow">${t("weather.eyebrow")}</p>
      </div>
      <div class="weather-body">
        ${cached ? renderWeatherBody(cached, t, area.coordinates) : renderWeatherPlaceholder(t)}
      </div>
    </section>
  `;
}

async function hydrateAreaWeather({ area, root, t, isCurrent }) {
  const section = root?.querySelector("#areaWeather");
  if (!section || !area?.coordinates) return;

  const body = section.querySelector(".weather-body");
  if (!body) return;

  const fill = (html, forecast = null) => {
    if (!isCurrent() || !root.contains(section)) return;
    body.innerHTML = html;
    body.querySelector("[data-weather-retry]")?.addEventListener("click", () => {
      weatherCache.delete(weatherCacheKey(area.coordinates));
      try {
        sessionStorage.removeItem(`${WEATHER_CACHE_PREFIX}${weatherCacheKey(area.coordinates)}`);
      } catch {
        // Ignore storage failures and just refetch.
      }
      hydrateAreaWeather({ area, root, t, isCurrent });
    });
    if (forecast) bindWeatherChart(body, forecast, t);
  };

  const cached = cachedWeather(area.coordinates);
  if (cached) {
    fill(renderWeatherBody(cached, t, area.coordinates), cached);
    return;
  }

  fill(renderWeatherPlaceholder(t));
  weatherAbort?.abort();
  weatherAbort = new AbortController();
  const requestId = ++weatherRequestId;

  try {
    const forecast = await fetchAreaWeather(area.coordinates, weatherAbort.signal);
    if (requestId !== weatherRequestId) return;
    fill(renderWeatherBody(forecast, t, area.coordinates), forecast);
  } catch (error) {
    if (error?.name === "AbortError" || requestId !== weatherRequestId) return;
    fill(renderWeatherPlaceholder(t, "error", area.coordinates));
  }
}

window.OpenTopoWeather = {
  renderAreaWeatherSection,
  hydrateAreaWeather
};
