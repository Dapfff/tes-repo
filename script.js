// script.js
const formPesan = document.getElementById('formPesan');
const kotakRingkasan = document.getElementById('kotakRingkasan');
const tombolKonfirmasi = document.getElementById('tombolKonfirmasi');

// Proses pas tombol "Cek Ringkasan Pesanan" ditekan
formPesan.addEventListener('submit', function(event) {
    event.preventDefault(); 

    // 1. Ambil data dari isian form
    const nama = document.getElementById('nama').value;
    const elemenTenda = document.getElementById('tenda');
    const hargaTenda = parseInt(elemenTenda.value);
    const namaTenda = elemenTenda.options[elemenTenda.selectedIndex].text;
    
    // --- INI TAMBAHAN BUAT TANGGAL ---
    const tanggal = document.getElementById('tanggal').value; 
    
    const hari = parseInt(document.getElementById('hari').value);

    // 2. Hitung total harganya
    const totalBayar = hargaTenda * hari;

    // 3. Ubah format angka jadi Rupiah
    const formatRupiah = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(totalBayar);

    // 4. Masukin datanya ke dalam kotak ringkasan di HTML
    document.getElementById('hasilNama').innerText = nama;
    document.getElementById('hasilTenda').innerText = namaTenda.split(' (')[0]; 
    
    // --- INI TAMBAHAN BUAT NAMPILIN TANGGAL ---
    document.getElementById('hasilTanggal').innerText = tanggal; 
    
    document.getElementById('hasilHari').innerText = hari;
    document.getElementById('hasilTotal').innerText = formatRupiah;

    // 5. Munculin kotak ringkasannya
    kotakRingkasan.classList.remove('sembunyi');
    formPesan.classList.add('sembunyi'); 
});

// Proses pas tombol "Konfirmasi & Sewa" ditekan
tombolKonfirmasi.addEventListener('click', function() {
    alert('Asyik! Pesanan berhasil dikonfirmasi. Selamat berkemping ria!');
    
    // Balikin ke tampilan awal form kosong
    formPesan.reset();
    formPesan.classList.remove('sembunyi');
    kotakRingkasan.classList.add('sembunyi');
});