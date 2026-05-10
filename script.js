// Data Produk Dummy
const produk = [
    { id: 1, nama: 'Omniscient Reader', harga: 25000 },
    { id: 2, nama: 'The World After The Fall', harga: 30000 },
    { id: 3, nama: 'The Remarried Empress', harga: 20000 },
    { id: 4, nama: 'Light and Shadow', harga: 18000 },
    { id: 5, nama: 'The Greatest Estate Developer', harga: 5000 },
    { id: 6, nama: 'Beware Of The Vilainess', harga: 7000 },
    { id: 7, nama: 'Navillera: Like A Butterfly', harga: 10000 },
    { id: 8, nama: 'Like Wind on a Dry Branch', harga: 15000 }
];

let keranjang = [];

// Fungsi format angka ke Rupiah
const formatRupiah = (angka) => {
    return 'Rp ' + angka.toLocaleString('id-ID');
};

// Render Daftar Produk ke HTML
const renderProduk = () => {
    const wadahProduk = document.getElementById('daftar-produk');
    produk.forEach(p => {
        const div = document.createElement('div');
        div.className = 'kartu-produk';
        div.innerHTML = `
            <div style="font-weight: bold">${p.nama}</div>
            <div class="harga">${formatRupiah(p.harga)}</div>
            <button onclick="tambahKeKeranjang(${p.id})">Tambah</button>
        `;
        wadahProduk.appendChild(div);
    });
};

// Fungsi Tambah Item ke Keranjang
const tambahKeKeranjang = (idProduk) => {
    const itemProduk = produk.find(p => p.id === idProduk);
    const itemDiKeranjang = keranjang.find(k => k.id === idProduk);

    if (itemDiKeranjang) {
        itemDiKeranjang.qty += 1;
    } else {
        keranjang.push({ ...itemProduk, qty: 1 });
    }
    renderKeranjang();
};

// Render Keranjang dan Hitung Total
const renderKeranjang = () => {
    const wadahKeranjang = document.getElementById('isi-keranjang');
    wadahKeranjang.innerHTML = '';
    
    let total = 0;

    keranjang.forEach(item => {
        const subtotal = item.harga * item.qty;
        total += subtotal;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.nama}</td>
            <td>${item.qty}</td>
            <td>${formatRupiah(subtotal)}</td>
        `;
        wadahKeranjang.appendChild(tr);
    });

    hitungDanTampilkanTotal(total);
};

// Logika Diskon & Perhitungan Total
const hitungDanTampilkanTotal = (total) => {
    let diskon = 0;
    // Jika total > 100.000, dapat diskon 10%
    if (total > 100000) {
        diskon = total * 0.10;
    }
    let grandTotal = total - diskon;

    document.getElementById('teks-total').innerText = formatRupiah(total);
    document.getElementById('teks-diskon').innerText = formatRupiah(diskon);
    document.getElementById('teks-grand-total').innerText = formatRupiah(grandTotal);

    // Simpan nilai di global window untuk struk
    window.dataTransaksi = { total, diskon, grandTotal };
};

// Tampilkan Struk (Modal)
const tampilkanStruk = () => {
    if (keranjang.length === 0) {
        alert('Keranjang masih kosong!');
        return;
    }

    const isiStruk = document.getElementById('isi-struk');
    isiStruk.innerHTML = '';

    keranjang.forEach(item => {
        const subtotal = item.harga * item.qty;
        isiStruk.innerHTML += `
            <div class="struk-item">
                <span>${item.nama} x${item.qty}</span>
                <span>${formatRupiah(subtotal)}</span>
            </div>
        `;
    });

    const { total, diskon, grandTotal } = window.dataTransaksi;
    
    document.getElementById('tanggal-struk').innerText = new Date().toLocaleString('id-ID');
    document.getElementById('struk-total').innerText = formatRupiah(total);
    document.getElementById('struk-diskon').innerText = formatRupiah(diskon);
    document.getElementById('struk-grand-total').innerText = formatRupiah(grandTotal);

    document.getElementById('modal-struk').style.display = 'flex';
};

// Tutup Struk dan Reset Aplikasi
const tutupStruk = () => {
    document.getElementById('modal-struk').style.display = 'none';
    keranjang = []; // Kosongkan keranjang
    renderKeranjang(); // Render ulang tampilan keranjang
};

// Inisialisasi awal saat halaman dimuat
window.onload = renderProduk;