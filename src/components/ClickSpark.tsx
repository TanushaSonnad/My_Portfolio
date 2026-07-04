import React, { useEffect, useRef } from "react";

interface ClickSparkProps {
  sparkColor?: string;
  sparkCount?: number;
  sparkSpeed?: number;
  sparkRadius?: number;
}

export default function ClickSpark({
  sparkColor = "#FF4D00",
  sparkCount = 10,
  sparkSpeed = 4.5,
  sparkRadius = 2.5,
}: ClickSparkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let sparks: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      radius: number;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      sparks = sparks.filter((spark) => {
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.alpha -= 0.022; // Gradually disappear

        if (spark.alpha <= 0) return false;

        ctx.save();
        ctx.globalAlpha = spark.alpha;
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.radius * spark.alpha, 0, Math.PI * 2);
        ctx.fillStyle = sparkColor;
        ctx.fill();
        ctx.restore();

        return true;
      });

      animationId = requestAnimationFrame(animate);
    };

    const handleClick = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      for (let i = 0; i < sparkCount; i++) {
        // Distribute angles evenly with a small random deviation
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.3;
        const speed = (0.4 + Math.random() * 0.6) * sparkSpeed;
        
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1.0,
          radius: sparkRadius + Math.random() * 1.5,
        });
      }
    };

    window.addEventListener("mousedown", handleClick);
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousedown", handleClick);
      cancelAnimationFrame(animationId);
    };
  }, [sparkColor, sparkCount, sparkSpeed, sparkRadius]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
