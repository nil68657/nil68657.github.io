// Cuts the person out of a photo and writes a small grayscale PNG with a transparent
// background, ready for the dithered portrait in the contact section. macOS 14 or later.
// Runs on this machine only, and writes no photo metadata.
//
//   swift scripts/cut-portrait.swift photo.jpg portrait.png
//   cwebp -q 82 -alpha_q 90 -metadata none portrait.png -o src/assets/portrait.webp
import CoreImage
import CoreImage.CIFilterBuiltins
import Foundation
import Vision

let outputWidth: CGFloat = 480

guard CommandLine.arguments.count == 3,
  let photo = CIImage(
    contentsOf: URL(fileURLWithPath: CommandLine.arguments[1]), options: [.applyOrientationProperty: true])
else {
  print("usage: swift scripts/cut-portrait.swift photo.jpg portrait.png")
  exit(1)
}

let handler = VNImageRequestHandler(ciImage: photo)
let request = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([request])
guard let result = request.results?.first else {
  print("no person found in the photo")
  exit(1)
}

// One 32-bit float per pixel, 1 inside the person. Core Image counts y from the bottom.
let maskBuffer = try result.generateScaledMaskForImage(forInstances: result.allInstances, from: handler)
CVPixelBufferLockBaseAddress(maskBuffer, .readOnly)
let maskWidth = CVPixelBufferGetWidth(maskBuffer)
let maskHeight = CVPixelBufferGetHeight(maskBuffer)
let rowBytes = CVPixelBufferGetBytesPerRow(maskBuffer)
let base = CVPixelBufferGetBaseAddress(maskBuffer)!
var (left, right, top, bottom) = (maskWidth, 0, maskHeight, 0)
for y in 0..<maskHeight {
  let row = base.advanced(by: y * rowBytes).assumingMemoryBound(to: Float32.self)
  for x in 0..<maskWidth where row[x] > 0.5 {
    left = min(left, x)
    right = max(right, x)
    top = min(top, y)
    bottom = max(bottom, y)
  }
}
CVPixelBufferUnlockBaseAddress(maskBuffer, .readOnly)
let person = CGRect(
  x: left, y: maskHeight - 1 - bottom, width: right - left + 1, height: bottom - top + 1)

let gray = CIFilter.colorControls()
gray.inputImage = photo
gray.saturation = 0

let cut = CIFilter.blendWithMask()
cut.inputImage = gray.outputImage
cut.maskImage = CIImage(cvPixelBuffer: maskBuffer)
cut.backgroundImage = CIImage(color: .clear).cropped(to: photo.extent)

let scale = outputWidth / person.width
let output = cut.outputImage!
  .cropped(to: person)
  .transformed(by: CGAffineTransform(translationX: -person.minX, y: -person.minY))
  .transformed(by: CGAffineTransform(scaleX: scale, y: scale))

try CIContext().writePNGRepresentation(
  of: output, to: URL(fileURLWithPath: CommandLine.arguments[2]), format: .RGBA8,
  colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
print("wrote \(CommandLine.arguments[2]): \(Int(output.extent.width)) x \(Int(output.extent.height)), cropped from \(person)")
