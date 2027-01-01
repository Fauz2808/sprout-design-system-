import Vision; import CoreImage; import AppKit
let a=CommandLine.arguments,ctx=CIContext()
let out=a[1]
for f in a.dropFirst(2){
 let u=URL(fileURLWithPath:f),im=CIImage(contentsOf:u)!,n=u.deletingPathExtension().lastPathComponent
 let h=VNImageRequestHandler(ciImage:im)
 let r=VNGenerateForegroundInstanceMaskRequest(),p=VNGeneratePersonSegmentationRequest();p.qualityLevel = .accurate;p.outputPixelFormat=kCVPixelFormatType_OneComponent8
 do{try h.perform([r,p])}catch{print("ERR",error);continue}
 func save(_ b:CVPixelBuffer,_ s:String){var m=CIImage(cvPixelBuffer:b);m=m.transformed(by:CGAffineTransform(scaleX:im.extent.width/m.extent.width,y:im.extent.height/m.extent.height));try? ctx.writePNGRepresentation(of:m,to:URL(fileURLWithPath:"\(out)/\(n)-\(s).png"),format:.L8,colorSpace:CGColorSpace(name:CGColorSpace.linearGray)!)}
 if let o=r.results?.first{print(n,"objects",o.allInstances.count);if let m=try? o.generateScaledMaskForImage(forInstances:o.allInstances,from:h){save(m,"fg")}}else{print(n,"no foreground")}
 if let o=p.results?.first{save(o.pixelBuffer,"person")}
}
