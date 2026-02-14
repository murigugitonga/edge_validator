import { createWorker } from 'tesseract.js';

async function initValidator() {
    const video = document.getElementById('webcam') as HTMLVideoElement;
    const feedback = document.getElementById('feedback') as HTMLElement;

    // Setting up Camera
    const stream = await navigator.mediaDevices.getUserMedia({video : true});
    video.srcObject = stream;

    // Loading tesseract at the Edge
    const worker = await createWorker('eng');
    feedback.innerText = "Engine running. Align your ID Card";

    const processFrame = async () =>{
        // Temporary canvas to capture the frame
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 480;
        
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(video, 0, 0);

        // Running Local OCR
        const {data : {text, confidence} } = await worker.recognize(canvas);

        if (confidence > 70 && (text.includes("ID") || text.includes("PASS"))) {
            feedback.innerHTML = `<b style="color: #00ff88">VALIDATED SUCCESSFULLY</b> ${text.substring(0, 15)}...}`;
            feedback.classList.add('success');
            return;
        }
    };
    setInterval(processFrame, 1500);
}

initValidator();