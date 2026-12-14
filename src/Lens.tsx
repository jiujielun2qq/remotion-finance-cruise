import React,{useLayoutEffect,useRef} from 'react'
import {useCurrentFrame} from 'remotion'
export const smooth=(t:number,a:number,b:number)=>{
 const u=Math.min(1,Math.max(0,(t-a)/(b-a)))
 return u*u*(3-2*u)
}
export type Paint=(ctx:CanvasRenderingContext2D,frame:number)=>void
// Inverse radial map. Sample an overscan border so edges stay filled.
export function warp(out:CanvasRenderingContext2D,src:HTMLCanvasElement,k:number,grain:number,vignette:number){
 const {width:w,height:h}=out.canvas
 const input=src.getContext('2d')!.getImageData(0,0,w,h).data
 const result=out.createImageData(w,h),dst=result.data
 const dx=2/w,dy=2/h
 for(let y=0;y<h;y++){
  const v=y*dy-1
  for(let x=0;x<w;x++){
   const u=x*dx-1,r=u*u+v*v
   const g=(1+k*r)/(1+k*1.16)
   const a=Math.min(w-1.001,Math.max(0,(1+u*g)*w/2))
   const b=Math.min(h-1.001,Math.max(0,(1+v*g)*h/2))
   const l=Math.floor(a),m=Math.floor(b),j=4*(m*w+l),p=a-l,q=b-m
   const i=4*(y*w+x)
   const light=Math.max(0,1-vignette*r*r+grain*(Math.sin(b*2.86)+.4*Math.cos(a*2.38+b*.07)))
   for(let c=0;c<3;c++){
    const z=j+c
    dst[i+c]=light*((1-q)*(input[z]*(1-p)+input[z+4]*p)+q*(input[z+4*w]*(1-p)+input[z+4*w+4]*p))
   }
   dst[i+3]=255
  }
 }
 out.putImageData(result,0,0)
}
export function Screen({w,h,paint,strength,texture=0,shade=0}:{w:number,h:number,paint:Paint,strength:number,texture?:number,shade?:number}){
 const ref=useRef<HTMLCanvasElement>(null),f=useCurrentFrame()
 useLayoutEffect(()=>{
  const s=document.createElement('canvas');s.width=w;s.height=h
  paint(s.getContext('2d',{willReadFrequently:true})!,f)
  warp(ref.current!.getContext('2d')!,s,strength,texture,shade)
 },[f,w,h,paint,strength,texture,shade])
 return <canvas width={w} height={h} ref={ref}/>
}
