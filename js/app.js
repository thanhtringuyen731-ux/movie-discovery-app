// Dữ liệu mẫu về các bộ phim
const moviesData = [
    {
        id: 1,
        title: "Avatar: Dòng chảy của nước",
        year: 2022,
        genres: ["Hành động", "Khoa học viễn tưởng", "Phiêu lưu"],
        director: "James Cameron",
        actors: "Sam Worthington, Zoe Saldana, Sigourney Weaver",
        description: "Jake Sully và gia đình mới của mình trên hành tinh Pandora phải đối mặt với những mối đe dọa mới khi các nguồn tài nguyên quý giá thu hút sự chú ý của con người.",
        rating: 7.8,
        poster: "images/anh1.jpg"
    },
    {
        id: 2,
        title: "Top Gun: Maverick",
        year: 2022,
        genres: ["Hành động", "Phiêu lưu"],
        director: "Joseph Kosinski",
        actors: "Tom Cruise, Miles Teller, Jennifer Connelly",
        description: "Sau hơn ba mươi năm phục vụ, Pete Maverick Mitchell vẫn là một trong những phi công xuất sắc nhất của Hải quân, né tránh việc thăng chức để tránh bị gạt ra ngoài.",
        rating: 8.2,
        poster: "images/anh2.jpg"
    },
    {
        id: 3,
        title: "Avengers: Endgame",
        year: 2019,
        genres: ["Hành động", "Khoa học viễn tưởng", "Phiêu lưu"],
        director: "Anthony Russo, Joe Russo",
        actors: "Robert Downey Jr., Chris Evans, Mark Ruffalo",
        description: "Sau những sự kiện tàn khốc của Avengers: Infinity War, vũ trụ đang trong tình trạng đổ nát. Với sự giúp đỡ của những đồng minh còn lại, các Avengers tập hợp lại.",
        rating: 8.4,
        poster: "images/anh3.jpg"
    },
    {
        id: 4,
        title: "The Batman",
        year: 2022,
        genres: ["Hành động", "Tội phạm", "Bí ẩn"],
        director: "Matt Reeves",
        actors: "Robert Pattinson, Zoë Kravitz, Paul Dano",
        description: "Khi một kẻ sát nhân nhắm vào giới thượng lưu của Gotham bằng một loạt các âm mưu tàn bạo, Batman phải điều tra sự tham nhũng đen tối của thành phố.",
        rating: 7.8,
        poster: "images/anh4.jpg"
    },
    {
        id: 5,
        title: "Tình yêu và Thủy quái",
        year: 2022,
        genres: ["Lãng mạn", "Kỳ ảo"],
        director: "Guillermo del Toro",
        actors: "Sally Hawkins, Octavia Spencer, Michael Shannon",
        description: "Tại một cơ sở nghiên cứu cao cấp trong thời kỳ Chiến tranh Lạnh, một người gác cổng câm kết bạn với một sinh vật thủy sinh bị giam cầm.",
        rating: 7.3,
        poster: "images/anh5.jpg"
    },
    {
        id: 6,
        title: "Everything Everywhere All at Once",
        year: 2022,
        genres: ["Hành động", "Phiêu lưu", "Hài"],
        director: "Daniel Kwan, Daniel Scheinert",
        actors: "Michelle Yeoh, Stephanie Hsu, Ke Huy Quan",
        description: "Một phụ nữ trung niên Trung Quốc nhập cư bị cuốn vào một cuộc phiêu lưu điên rồ, nơi cô ấy phải sử dụng các kết nối và kỹ năng của mình để ngăn chặn thế giới bị hủy diệt.",
        rating: 8.1,
        poster: "images/anh6.jpg"
    },
    {
        id: 7,
        title: "Parasite",
        year: 2019,
        genres: ["Hài", "Tội phạm", "Kịch"],
        director: "Bong Joon Ho",
        actors: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
        description: "Một gia đình nghèo thâm nhập vào hộ gia đình giàu có bằng cách giả vờ là những người có trình độ cao, nhưng họ sớm bị cuốn vào một chuỗi sự kiện bất ngờ.",
        rating: 8.6,
        poster: "images/anh7.jpg"
    },
    {
        id: 8,
        title: "Spider-Man: No Way Home",
        year: 2021,
        genres: ["Hành động", "Phiêu lưu", "Khoa học viễn tưởng"],
        director: "Jon Watts",
        actors: "Tom Holland, Zendaya, Benedict Cumberbatch",
        description: "Với danh tính của Spider-Man đã bị tiết lộ, Peter Parker yêu cầu sự giúp đỡ từ Doctor Strange để phục hồi bí mật của mình.",
        rating: 8.2,
        poster: "images/anh8.jpg"
    },
    {
        id: 9,
        title: "Dune",
        year: 2021,
        genres: ["Phiêu lưu", "Khoa học viễn tưởng", "Kịch"],
        director: "Denis Villeneuve",
        actors: "Timothée Chalamet, Rebecca Ferguson, Oscar Isaac",
        description: "Con trai của một gia đình quý tộc được giao nhiệm vụ bảo vệ hành tinh sa mạc quý giá nhất vũ trụ và là hành tinh duy nhất sản xuất ra loại gia vị có giá trị nhất.",
        rating: 8.0,
        poster: "images/anh9.jpg"
    },
    {
        id: 10,
        title: "The Matrix",
        year: 1999,
        genres: ["Hành động", "Khoa học viễn tưởng"],
        director: "Lana Wachowski, Lilly Wachowski",
        actors: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
        description: "Một hacker máy tính tìm hiểu từ những kẻ kháng chiến bí ẩn về bản chất thực sự của thực tại và vai trò của anh ta trong cuộc chiến chống lại những kẻ thù kiểm soát nó.",
        rating: 8.7,
        poster: "images/anh10.jpg"
    },
    {
        id: 11,
        title: "Inception",
        year: 2010,
        genres: ["Hành động", "Khoa học viễn tưởng", "Hồi hộp"],
        director: "Christopher Nolan",
        actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Ellen Page",
        description: "Một tên trộm, người ăn cắp bí mật doanh nghiệp thông qua việc sử dụng công nghệ chia sẻ giấc mơ, được trao nhiệm vụ đảo ngược: phải cấy một ý tưởng vào tâm trí của một giám đốc điều hành.",
        rating: 8.8,
        poster: "images/anh11.jpg"
    },
    {
        id: 12,
        title: "Interstellar",
        year: 2014,
        genres: ["Phiêu lưu", "Khoa học viễn tưởng", "Kịch"],
        director: "Christopher Nolan",
        actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        description: "Một nhóm nhà thám hiểm đi qua lỗ sâu trong không gian trong nỗ lực đảm bảo sự sống còn của nhân loại.",
        rating: 8.6,
        poster: "images/anh12.jpg"
    }
];

// Các biến toàn cục
let currentMovies = [...moviesData];
let selectedGenres = [];
let searchTerm = "";
let timeoutId = null;

// DOM Elements
const movieGrid = document.getElementById('movie-grid');
const genreList = document.getElementById('genre-list');
const searchInput = document.getElementById('search-input');
const themeToggle = document.getElementById('theme-toggle');
const resultsCount = document.getElementById('results-count');
const emptyState = document.getElementById('empty-state');
const selectAllBtn = document.getElementById('select-all');
const clearAllBtn = document.getElementById('clear-all');
const movieModal = document.getElementById('movie-modal');
const modalOverlay = document.getElementById('modal-overlay');
const closeModal = document.getElementById('close-modal');

// Hàm khởi tạo ứng dụng
function initApp() {
    renderMovies(currentMovies);
    setupGenreFilters();
    setupEventListeners();
    loadThemeFromStorage();
}

// Hàm hiển thị danh sách phim
function renderMovies(movies) {
    if (movies.length === 0) {
        movieGrid.innerHTML = '';
        emptyState.style.display = 'block';
        resultsCount.textContent = 'Không tìm thấy phim nào';
        return;
    }
    
    emptyState.style.display = 'none';
    resultsCount.textContent = `Tìm thấy ${movies.length} phim`;
    
    movieGrid.innerHTML = movies.map(movie => `
        <div class="movie-card" data-id="${movie.id}">
            <img src="${movie.poster}" alt="${movie.title}" class="card-poster">
            <div class="card-content">
                <h3 class="card-title">${movie.title}</h3>
                <p class="card-year">${movie.year}</p>
                <div class="card-genres">
                    ${movie.genres.map(genre => `<span class="genre-tag">${genre}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
    
    // Thêm sự kiện click cho từng thẻ phim
    document.querySelectorAll('.movie-card').forEach(card => {
        card.addEventListener('click', () => openMovieModal(card.dataset.id));
    });
}

// Hàm thiết lập bộ lọc thể loại
function setupGenreFilters() {
    // Lấy tất cả thể loại từ dữ liệu phim
    const allGenres = [];
    moviesData.forEach(movie => {
        movie.genres.forEach(genre => {
            if (!allGenres.includes(genre)) {
                allGenres.push(genre);
            }
        });
    });
    
    // Đếm số lượng phim cho mỗi thể loại
    const genreCounts = {};
    allGenres.forEach(genre => {
        genreCounts[genre] = moviesData.filter(movie => 
            movie.genres.includes(genre)
        ).length;
    });
    
    // Sắp xếp thể loại theo số lượng phim (giảm dần)
    allGenres.sort((a, b) => genreCounts[b] - genreCounts[a]);
    
    // Tạo HTML cho danh sách thể loại
    genreList.innerHTML = allGenres.map(genre => `
        <div class="genre-item">
            <input type="checkbox" id="genre-${genre}" value="${genre}">
            <label for="genre-${genre}">
                ${genre}
                <span class="genre-count">${genreCounts[genre]}</span>
            </label>
        </div>
    `).join('');
    
    // Thêm sự kiện change cho các checkbox
    document.querySelectorAll('.genre-item input').forEach(checkbox => {
        checkbox.addEventListener('change', handleGenreFilter);
    });
}

// Hàm xử lý lọc theo thể loại
function handleGenreFilter() {
    selectedGenres = Array.from(document.querySelectorAll('.genre-item input:checked'))
        .map(checkbox => checkbox.value);
    
    filterMovies();
}

// Hàm lọc phim kết hợp tìm kiếm và thể loại
function filterMovies() {
    let filteredMovies = [...moviesData];
    
    // Lọc theo thể loại nếu có thể loại được chọn
    if (selectedGenres.length > 0) {
        filteredMovies = filteredMovies.filter(movie => 
            selectedGenres.some(genre => movie.genres.includes(genre))
        );
    }
    
    // Lọc theo từ khóa tìm kiếm
    if (searchTerm.trim() !== '') {
        const term = searchTerm.toLowerCase();
        filteredMovies = filteredMovies.filter(movie => 
            movie.title.toLowerCase().includes(term)
        );
    }
    
    currentMovies = filteredMovies;
    renderMovies(currentMovies);
}

// Hàm thiết lập các sự kiện
function setupEventListeners() {
    // Sự kiện tìm kiếm với debounce
    searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        
        // Xóa timeout cũ nếu có
        if (timeoutId) {
            clearTimeout(timeoutId);
        }
        
        // Tạo timeout mới (debounce 300ms)
        timeoutId = setTimeout(() => {
            filterMovies();
        }, 300);
    });
    
    // Sự kiện chọn tất cả thể loại
    selectAllBtn.addEventListener('click', () => {
        document.querySelectorAll('.genre-item input').forEach(checkbox => {
            checkbox.checked = true;
        });
        selectedGenres = Array.from(document.querySelectorAll('.genre-item input'))
            .map(checkbox => checkbox.value);
        filterMovies();
    });
    
    // Sự kiện bỏ chọn tất cả thể loại
    clearAllBtn.addEventListener('click', () => {
        document.querySelectorAll('.genre-item input').forEach(checkbox => {
            checkbox.checked = false;
        });
        selectedGenres = [];
        filterMovies();
    });
    
    // Sự kiện toggle theme
    themeToggle.addEventListener('change', toggleTheme);
    
    // Sự kiện đóng modal
    closeModal.addEventListener('click', closeMovieModal);
    modalOverlay.addEventListener('click', closeMovieModal);
    
    // Đóng modal bằng phím ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMovieModal();
        }
    });
}

// Hàm mở modal chi tiết phim
function openMovieModal(movieId) {
    const movie = moviesData.find(m => m.id === parseInt(movieId));
    
    if (!movie) return;
    
    // Cập nhật nội dung modal
    document.getElementById('modal-title').textContent = movie.title;
    document.getElementById('modal-poster').src = movie.poster;
    document.getElementById('modal-poster').alt = movie.title;
    document.getElementById('modal-year').textContent = movie.year;
    document.getElementById('modal-director').textContent = movie.director;
    document.getElementById('modal-actors').textContent = movie.actors;
    document.getElementById('modal-genres').textContent = movie.genres.join(', ');
    document.getElementById('modal-description').textContent = movie.description;
    document.getElementById('modal-rating').textContent = movie.rating;
    
    // Hiển thị modal
    movieModal.classList.add('show');
    modalOverlay.classList.add('show');
    
    // Ngăn scroll body khi modal mở
    document.body.style.overflow = 'hidden';
}

// Hàm đóng modal
function closeMovieModal() {
    movieModal.classList.remove('show');
    modalOverlay.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Hàm chuyển đổi chế độ sáng/tối
function toggleTheme() {
    const isDarkMode = themeToggle.checked;
    document.body.classList.toggle('dark-mode', isDarkMode);
    
    // Lưu vào localStorage
    localStorage.setItem('movieAppTheme', isDarkMode ? 'dark' : 'light');
}

// Hàm tải theme từ localStorage
function loadThemeFromStorage() {
    const savedTheme = localStorage.getItem('movieAppTheme');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.checked = true;
    } else {
        document.body.classList.remove('dark-mode');
        themeToggle.checked = false;
    }
}

// Khởi chạy ứng dụng khi trang đã tải xong
document.addEventListener('DOMContentLoaded', initApp);