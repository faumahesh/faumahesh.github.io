if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initInteractiveDrone);
} else {
  initInteractiveDrone();
}

// Interactive AI Drone Hover & Tilt Tracking
function initInteractiveDrone() {
  const zone = document.getElementById("drone-zone");
  const drone = document.getElementById("interactive-drone");
  const status = document.getElementById("drone-status");
  
  if (zone && drone) {
    zone.addEventListener("mousemove", (e) => {
      const rect = zone.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Calculate tilt based on position
      const tiltX = -y * 0.15;
      const tiltY = x * 0.15;
      
      // Translate and tilt the drone toward the mouse
      drone.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      
      if (status) {
        status.textContent = `AI Pilot: Tracking Cursor [X: ${Math.round(x)}, Y: ${Math.round(y)}]`;
      }
    });
    
    zone.addEventListener("mouseleave", () => {
      // Return smoothly to center hover
      drone.style.transform = "translate(0, 0) rotateX(0) rotateY(0)";
      if (status) {
        status.textContent = "AI Pilot: Autonomous Hover";
      }
    });
  }
}
