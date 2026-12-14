class VoiceCapture extends AudioWorkletProcessor {
  constructor(){
    super()
    this.data=new Float32Array(4096)
    this.pos=0
    this.port.onmessage=()=>{
      if(this.pos)this.port.postMessage(this.data.slice(0,this.pos))
      this.pos=0
      this.port.postMessage('end')
    }
  }
  process(inputs) {
    const input=inputs[0]?.[0]
    if(input)for(const sample of input){
      this.data[this.pos++]=sample
      if(this.pos===this.data.length){this.port.postMessage(this.data);this.pos=0}
    }
    return true
  }
}
registerProcessor('riji-voice',VoiceCapture)
