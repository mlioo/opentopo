import Foundation
import ImageIO
import CoreGraphics
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count >= 4 else {
  fputs("usage: optimize-photo <input> <output> <maxDim> [quality 0-1]\n", stderr)
  exit(2)
}

let inputURL = URL(fileURLWithPath: args[1])
let outputURL = URL(fileURLWithPath: args[2])
let maxDim = CGFloat(Double(args[3]) ?? 1200)
let quality = CGFloat(Double(args.count > 4 ? args[4] : "0.82") ?? 0.82)

guard let source = CGImageSourceCreateWithURL(inputURL as CFURL, [kCGImageSourceShouldCache: false] as CFDictionary) else {
  fputs("failed to open \(args[1])\n", stderr)
  exit(1)
}

let options: [CFString: Any] = [
  kCGImageSourceCreateThumbnailFromImageAlways: true,
  kCGImageSourceCreateThumbnailWithTransform: true,
  kCGImageSourceThumbnailMaxPixelSize: Int(maxDim),
  kCGImageSourceShouldCacheImmediately: true
]

guard let image = CGImageSourceCreateThumbnailAtIndex(source, 0, options as CFDictionary) else {
  fputs("failed to thumbnail \(args[1])\n", stderr)
  exit(1)
}

try FileManager.default.createDirectory(
  at: outputURL.deletingLastPathComponent(),
  withIntermediateDirectories: true
)

let type = UTType.jpeg.identifier as CFString
guard let dest = CGImageDestinationCreateWithURL(outputURL as CFURL, type, 1, nil) else {
  fputs("failed to create dest \(args[2])\n", stderr)
  exit(1)
}

let props: [CFString: Any] = [kCGImageDestinationLossyCompressionQuality: quality]
CGImageDestinationAddImage(dest, image, props as CFDictionary)
guard CGImageDestinationFinalize(dest) else {
  fputs("failed to write \(args[2])\n", stderr)
  exit(1)
}

print("\(image.width)x\(image.height)")
