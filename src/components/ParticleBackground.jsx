import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const ParticleBackground = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      // loadSlim giúp tải file siêu nhẹ, web không bị giật lag
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  return (
    init && <Particles
      id="tsparticles"
      options={{
        background: {
          color: { value: "transparent" }, // Nền trong suốt để lộ nền Cyberpunk của bạn
        },
        fpsLimit: 60,
        interactivity: {
          events: {
            onClick: { enable: true, mode: "push" }, // Click chuột sẽ "bắn" ra thêm hạt
            onHover: { enable: true, mode: "repulse" }, // Di chuột sẽ đẩy các hạt ra xa
            resize: true,
          },
          modes: {
            push: { quantity: 3 },
            repulse: { distance: 100, duration: 0.4 },
          },
        },
        particles: {
          color: { value: ["#00e676", "#b5179e"] }, // Hạt màu Xanh Neon và Tím Neon
          links: {
            color: "#00e676", // Tia laser nối giữa các hạt
            distance: 120,
            enable: true,
            opacity: 0.2,
            width: 1,
          },
          move: {
            direction: "none",
            enable: true,
            outModes: { default: "bounce" },
            random: true,
            speed: 1.5, // Tốc độ bay lơ lửng
            straight: false,
          },
          number: {
            density: { enable: true, area: 800 },
            value: 50, // Số lượng hạt bụi (đừng để nhiều quá sẽ rối mắt)
          },
          opacity: { value: 0.6 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 3 } }, // Kích thước hạt
        },
        detectRetina: true,
      }}
    />
  );
};

export default ParticleBackground;