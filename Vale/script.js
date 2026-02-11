function setupPreview(inputId, imgId){
  const input = document.getElementById(inputId);
  const img = document.getElementById(imgId);
  input.addEventListener('change', (e)=>{
    const file = e.target.files && e.target.files[0];
    if(!file) return;
    const url = URL.createObjectURL(file);
    img.onload = ()=> URL.revokeObjectURL(url);
    img.src = url;
  });
}

setupPreview('girlInput','girlPreview');
setupPreview('boyInput','boyPreview');

// small accessibility: pressing Enter/Space on the preview will trigger file chooser
['girlPreview','boyPreview'].forEach(id=>{
  const img = document.getElementById(id);
  if(!img) return;
  img.tabIndex = 0;
  img.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter' || e.key === ' ') {
      const input = e.target.id === 'girlPreview' ? document.getElementById('girlInput') : document.getElementById('boyInput');
      input.focus();
      input.click();
    }
  });
});