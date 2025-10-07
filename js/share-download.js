  const card = document.querySelector('.social-card');

  // Download business card as image
  document.getElementById('download-btn').addEventListener('click', () => {
    if (!card) return alert('Card not found');
    
    html2canvas(card, { scale: 2 }).then(canvas => {
      const link = document.createElement('a');
      link.download = 'PuritySolarInverterCard.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }).catch(err => {
      console.error(err);
      alert('Download failed. Please try again.');
    });
  });

  // Share business card
  document.getElementById('share-btn').addEventListener('click', async () => {
    if (!card) return alert('Card not found');
    
    try {
      const canvas = await html2canvas(card, { scale: 2 });
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      const file = new File([blob], 'PuritySolarCard.png', { type: 'image/png' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Purity Solar Inverter',
          text: 'Contact Purity Solar Inverter for reliable energy solutions. Learn more:',
          url: window.location.href
        });
      } else {
        // Fallback to copying link
        await navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard. Image sharing not supported on this device.');
      }
    } catch (err) {
      console.error(err);
      alert('Sharing failed.');
    }
  });