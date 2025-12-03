import React, { useRef, useEffect, useState } from "react";

function CameraCapture({ onClose }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);

  // 1. 웹캠 접근 로직
  useEffect(() => {
    let localStream = null;

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ video: true })
        .then((mediaStream) => {
          localStream = mediaStream;
          setStream(mediaStream);
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
          }
        })
        .catch((err) => {
          console.error("웹캠 접근 오류:", err);
          alert("웹캠 접근 권한이 필요합니다.");
        });
    } else {
      alert("이 브라우저는 getUserMedia를 지원하지 않습니다.");
    }

    return () => {
      if (localStream) {
        localStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // 2. 비디오 로드 완료 시 재생
  const handleVideoLoaded = () => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.warn("비디오 재생 자동 시작 실패:", error);
      });
    }
  };

  // 3. [수정됨] 사진 촬영 후 파일로 변환하여 부모에게 전달
  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || !stream) {
      alert("카메라 스트림이 준비되지 않았습니다.");
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (blob) {
          // [중요] File 생성자 옵션을 더 구체적으로 명시
          const capturedFile = new File([blob], "webcam_capture.jpg", {
            type: "image/jpeg",
            lastModified: new Date().getTime(), // 현재 시간
          });

          console.log("캡처된 파일:", capturedFile); // 디버깅용 로그

          // 부모에게 파일 전달
          if (onClose) {
            onClose(capturedFile);
          }
        } else {
          alert("이미지 캡처에 실패했습니다.");
        }
      },
      "image/jpeg",
      0.95
    ); // 화질 0.95 설정
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2 style={{ marginBottom: "20px" }}>웹캠으로 사진 촬영</h2>
      <video
        ref={videoRef}
        onLoadedMetadata={handleVideoLoaded}
        style={{
          width: "100%",
          maxWidth: "500px",
          transform: "scaleX(-1)",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
        autoPlay
        playsInline
        muted
      />
      <br />
      <button
        onClick={handleCapture}
        disabled={!stream}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          backgroundColor: "#8a2be2",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: stream ? "pointer" : "not-allowed",
          opacity: stream ? 1 : 0.6,
        }}
      >
        촬영하고 분석하기
      </button>

      {/* 데이터 캡처용 캔버스 (숨김) */}
      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
}

export default CameraCapture;
