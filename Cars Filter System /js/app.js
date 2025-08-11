// Filtreleme ve sıralama fonksiyonları
document.addEventListener('DOMContentLoaded', function() {
    const carWrappers = document.querySelectorAll('.car-wrapper');
    const sortSelect = document.getElementById('sort-select');
    const brandSelect = document.getElementById('brand-select');
    const modelSelect = document.getElementById('model-select');
  
    // Gelişmiş filtreler
    const advancedFilterBtn = document.getElementById('advanced-filter-btn');
    const advancedFilterPanel = document.getElementById('advanced-filter-panel');
    const searchBtn = document.getElementById('search-btn');
    const resetFiltersBtn = document.getElementById('reset-filters-btn');
  
    // Gelişmiş filtre input'ları
    const kmMin = document.getElementById('km-min');
    const kmMax = document.getElementById('km-max');
    const yearMin = document.getElementById('year-min');
    const yearMax = document.getElementById('year-max');
    const transmissionFilter = document.getElementById('transmission-filter');
    const fuelFilter = document.getElementById('fuel-filter');
    const powerMin = document.getElementById('power-min');
    const powerMax = document.getElementById('power-max');
  
    // Orijinal sırayı sakla
    const originalOrder = Array.from(carWrappers);
  
    // Filtreleme fonksiyonu
    function filterCars() {
      const selectedBrand = brandSelect.value;
      const selectedModel = modelSelect.value;
  
      carWrappers.forEach(wrapper => {
        const carTitle = wrapper.querySelector('.car-title').textContent;
        const specs = wrapper.querySelectorAll('.spec-item');
        let showCar = true;
  
        // Marka filtresi
        if (selectedBrand && !carTitle.includes(selectedBrand)) {
          showCar = false;
        }
  
        // Model filtresi
        if (selectedModel && !carTitle.includes(selectedModel)) {
          showCar = false;
        }
  
        // Gelişmiş filtreler
        if (showCar) {
          // Kilometer filtresi
          if (kmMin.value || kmMax.value) {
            const kmText = Array.from(specs).find(spec => spec.textContent.includes('Kilometer:'))?.textContent;
            if (kmText) {
              const km = parseInt(kmText.replace(/[^\d]/g, ''));
              if (kmMin.value && km < parseInt(kmMin.value)) showCar = false;
              if (kmMax.value && km > parseInt(kmMax.value)) showCar = false;
            }
          }
  
          // Yıl filtresi
          if (yearMin.value || yearMax.value) {
            const yearText = Array.from(specs).find(spec => spec.textContent.includes('Erstzulassung:'))?.textContent;
            if (yearText) {
              let year;
              if (yearText.includes('/')) {
                year = parseInt(yearText.split('/')[1]); // "03/2019"
              } else {
                year = parseInt(yearText.replace(/[^\d]/g, '')); // "2019"
              }
              if (yearMin.value && year < parseInt(yearMin.value)) showCar = false;
              if (yearMax.value && year > parseInt(yearMax.value)) showCar = false;
            }
          }
  
          // Vites filtresi
          if (transmissionFilter.value) {
            const transmissionText = Array.from(specs).find(spec => spec.textContent.includes('Getriebe:'))?.textContent;
            if (transmissionText && !transmissionText.includes(transmissionFilter.value)) {
              showCar = false;
            }
          }
  
          // Yakıt filtresi
          if (fuelFilter.value) {
            const fuelText = Array.from(specs).find(spec => spec.textContent.includes('Kraftstoff:'))?.textContent;
            if (fuelText && !fuelText.includes(fuelFilter.value)) {
              showCar = false;
            }
          }
  
          // Güç filtresi
          if (powerMin.value || powerMax.value) {
            const powerText = Array.from(specs).find(spec => spec.textContent.includes('Leistung:'))?.textContent;
            if (powerText) {
              const power = parseInt(powerText.replace(/[^\d]/g, ''));
              if (powerMin.value && power < parseInt(powerMin.value)) showCar = false;
              if (powerMax.value && power > parseInt(powerMax.value)) showCar = false;
            }
          }
        }
  
        if (showCar) {
          // Arabayı göster (animasyonlu)
          wrapper.style.display = 'block';
          setTimeout(() => { wrapper.classList.remove('fade-out'); }, 10);
        } else {
          // Arabayı gizle (animasyonlu)
          wrapper.classList.add('fade-out');
          setTimeout(() => { wrapper.style.display = 'none'; }, 300);
        }
      });
    }
  
    // Marka filtresi değiştiğinde
    brandSelect.addEventListener('change', function() {
      filterCars();
      // Model seçimini sıfırla
      modelSelect.value = '';
    });
  
    // Model filtresi değiştiğinde
    modelSelect.addEventListener('change', function() {
      filterCars();
    });
  
    // Model select'i devre dışı bırak (başlangıçta)
    modelSelect.disabled = true;
    modelSelect.style.opacity = '0.5';
    modelSelect.style.cursor = 'not-allowed';
  
    // Marka seçildiğinde model'i aktif et
    brandSelect.addEventListener('change', function() {
      if (this.value) {
        modelSelect.disabled = false;
        modelSelect.style.opacity = '1';
        modelSelect.style.cursor = 'pointer';
        modelSelect.value = '';
        updateModelOptions(this.value);
      } else {
        modelSelect.disabled = true;
        modelSelect.style.opacity = '0.5';
        modelSelect.style.cursor = 'not-allowed';
        modelSelect.value = '';
        updateModelOptions('');
      }
      filterCars();
    });
  
    // Model seçeneklerini güncelle
    function updateModelOptions(selectedBrand) {
      const allOptions = modelSelect.querySelectorAll('option');
  
      allOptions.forEach(option => {
        if (option.value === '') {
          option.style.display = 'block'; // "Alle Modelle" hep açık
        } else if (selectedBrand === 'Mercedes-Benz') {
          option.style.display = (option.value === 'Vito' || option.value === 'e-Vito') ? 'block' : 'none';
        } else if (selectedBrand === 'Ford') {
          option.style.display = (option.value === 'Transit Custom') ? 'block' : 'none';
        } else {
          option.style.display = 'none';
        }
      });
    }
  
    // Gelişmiş filtreler butonu
    advancedFilterBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      advancedFilterPanel.classList.toggle('show');
    });
  
    // Panel içine tıklayınca kapanmayı engelle
    advancedFilterPanel.addEventListener('click', function(e) {
      e.stopPropagation();
    });
  
    // Sayfanın herhangi bir yerine tıklayınca paneli kapat
    document.addEventListener('click', function() {
      if (advancedFilterPanel.classList.contains('show')) {
        advancedFilterPanel.classList.remove('show');
      }
    });
  
    // Arama butonu
    searchBtn.addEventListener('click', function() {
      filterCars();
    });
  
    // Enter ile arama
    function handleEnterKey(event) {
      if (event.key === 'Enter') {
        filterCars();
      }
    }
    kmMin.addEventListener('keypress', handleEnterKey);
    kmMax.addEventListener('keypress', handleEnterKey);
    yearMin.addEventListener('keypress', handleEnterKey);
    yearMax.addEventListener('keypress', handleEnterKey);
    transmissionFilter.addEventListener('keypress', handleEnterKey);
    fuelFilter.addEventListener('keypress', handleEnterKey);
    powerMin.addEventListener('keypress', handleEnterKey);
    powerMax.addEventListener('keypress', handleEnterKey);
  
    // Reset butonu
    resetFiltersBtn.addEventListener('click', function() {
      kmMin.value = '';
      kmMax.value = '';
      yearMin.value = '';
      yearMax.value = '';
      transmissionFilter.value = '';
      fuelFilter.value = '';
      powerMin.value = '';
      powerMax.value = '';
  
      brandSelect.value = '';
      modelSelect.value = '';
      sortSelect.value = '';
  
      filterCars();
    });
  
    // Fiyata göre sıralama
    sortSelect.addEventListener('change', function() {
      const sortType = this.value;
      const carsGrid = document.querySelector('.cars-grid');
      const visibleCars = Array.from(carWrappers).filter(wrapper =>
        wrapper.style.display !== 'none'
      );
  
      if (sortType === 'low-to-high') {
        visibleCars.sort((a, b) => {
          const priceA = parseInt(a.querySelector('.price').textContent.replace(/[^\d]/g, ''));
          const priceB = parseInt(b.querySelector('.price').textContent.replace(/[^\d]/g, ''));
          return priceA - priceB;
        });
      } else if (sortType === 'high-to-low') {
        visibleCars.sort((a, b) => {
          const priceA = parseInt(a.querySelector('.price').textContent.replace(/[^\d]/g, ''));
          const priceB = parseInt(b.querySelector('.price').textContent.replace(/[^\d]/g, ''));
          return priceB - priceA;
        });
      } else {
        visibleCars.sort((a, b) => originalOrder.indexOf(a) - originalOrder.indexOf(b));
      }
  
      visibleCars.forEach(wrapper => {
        carsGrid.appendChild(wrapper);
      });
    });
  });
  