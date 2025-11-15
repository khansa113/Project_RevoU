document.addEventListener('DOMContentLoaded', loadTasks);

// Fungsi Utama: Menambahkan Tugas
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") return;

    // Data tugas yang akan disimpan
    const task = {
        text: taskText,
        completed: false // Default tugas belum selesai
    };

    // Tambahkan tugas ke tampilan dan simpan
    createTaskElement(task);
    saveTask(task);
    
    taskInput.value = "";
}

// Fungsi Bantuan: Membuat Elemen LI di HTML
function createTaskElement(task) {
    let li = document.createElement("li");
    // Isi LI dengan teks tugas dan tombol hapus
    li.innerHTML = `${task.text} <span class="delete" onclick="removeTask(this)">x</span>`;

    // Tambahkan class 'completed' jika tugas sudah selesai
    if (task.completed) {
        li.classList.add('completed');
    }

    // Tambahkan event listener untuk menandai selesai saat item diklik
    li.onclick = function() {
        toggleComplete(this);
    };
    
    document.getElementById("taskList").appendChild(li);
}

// Fungsi Data: Menyimpan tugas ke localStorage
function saveTask(task) {
    // Ambil data lama, atau buat array kosong jika belum ada
    const tasks = JSON.parse(localStorage.getItem('hello_kitty_tasks')) || [];
    tasks.push(task);
    localStorage.setItem('hello_kitty_tasks', JSON.stringify(tasks));
}

// Fungsi Data: Memuat tugas dari localStorage saat halaman dibuka
function loadTasks() {
    // Pastikan menggunakan kunci penyimpanan yang baru
    const tasks = JSON.parse(localStorage.getItem('hello_kitty_tasks'));
    if (tasks) {
        tasks.forEach(task => createTaskElement(task));
    }
}

// Fungsi Utama: Menghapus Tugas
function removeTask(el) {
    const li = el.parentElement;
    const taskText = li.innerText.replace(' x', '').trim();

    // Hapus dari tampilan
    li.remove();

    // Hapus dari localStorage
    let tasks = JSON.parse(localStorage.getItem('hello_kitty_tasks'));
    // Filter array untuk mempertahankan tugas yang TIDAK sama dengan yang dihapus
    tasks = tasks.filter(task => task.text !== taskText);
    localStorage.setItem('hello_kitty_tasks', JSON.stringify(tasks));
}

// Fungsi Utama: Menandai tugas selesai (toggle)
function toggleComplete(li) {
    li.classList.toggle('completed'); // Toggle class CSS

    const taskText = li.innerText.replace(' x', '').trim();
    let tasks = JSON.parse(localStorage.getItem('hello_kitty_tasks'));

    // Temukan dan perbarui status 'completed' di localStorage
    const updatedTasks = tasks.map(task => {
        if (task.text === taskText) {
            task.completed = !task.completed;
        }
        return task;
    });

    localStorage.setItem('hello_kitty_tasks', JSON.stringify(updatedTasks));
}