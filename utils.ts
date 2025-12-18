// Convert file to Base64
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

// Extract dominant color from image
export const extractColorFromImage = (imageSrc: string): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageSrc;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve('#000000');
        return;
      }
      canvas.width = 1;
      canvas.height = 1;
      ctx.drawImage(img, 0, 0, 1, 1);
      const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
      resolve(`rgb(${r},${g},${b})`);
    };
    img.onerror = () => resolve('#000000');
  });
};

// Generate a random ID
export const generateId = () => Math.random().toString(36).substr(2, 9);

// Create a demo image (Base64) for initial state
export const getDemoImage = (): string => {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 1000;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  
  // Create a trendy gradient background
  const gradient = ctx.createLinearGradient(0, 0, 800, 1000);
  gradient.addColorStop(0, '#3b82f6'); // Blue-500
  gradient.addColorStop(1, '#8b5cf6'); // Violet-500
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 800, 1000);
  
  // Abstract shape
  ctx.beginPath();
  ctx.arc(400, 500, 200, 0, 2 * Math.PI);
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  ctx.fill();
  
  // Text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 60px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('演示预览', 400, 500);
  
  return canvas.toDataURL('image/png');
};