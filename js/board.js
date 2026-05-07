// ===== BOARD.JS - 게시판 로컬 데모 =====

// 샘플 게시글 데이터 (Firebase 연동 전 로컬 테스트용)
let posts = [
  { id:1, cat:'notice', title:'2024학년도 2학기 수강신청 안내', author:'교학처', date:'2024-08-20', views:312, content:'2024학년도 2학기 수강신청 기간을 안내드립니다.\n\n■ 수강신청 기간: 2024년 8월 26일(월) ~ 8월 30일(금)\n■ 신청 방법: 학교 포털 로그인 → 수강신청 메뉴\n■ 유의사항: 학점 초과 신청 불가, 선수 과목 이수 확인 필수\n\n문의: 교학처 02-1234-5678', comments:[{author:'김학생',text:'감사합니다!',date:'2024-08-21'}] },
  { id:2, cat:'notice', title:'여름방학 도서관 운영시간 변경 안내', author:'도서관', date:'2024-08-15', views:187, content:'여름방학 기간 동안 도서관 운영시간이 변경됩니다.\n\n■ 변경 기간: 2024년 8월 1일 ~ 8월 31일\n■ 평일: 09:00 ~ 18:00 (기존 21:00에서 변경)\n■ 주말: 휴관\n\n이용에 참고하시기 바랍니다.', comments:[] },
  { id:3, cat:'notice', title:'2024 산학협력 취업 박람회 개최 안내', author:'취업지원센터', date:'2024-08-10', views:524, content:'50개 협력 기업이 참가하는 대규모 취업 박람회를 개최합니다!\n\n■ 일시: 2024년 9월 5일(목) 10:00 ~ 17:00\n■ 장소: 학생회관 대강당\n■ 참여 기업: 삼성전자, 카카오, 네이버, LG CNS 등 50개사\n■ 준비물: 이력서 5부, 포트폴리오\n\n사전 등록 시 기업별 면접 예약 가능합니다.', comments:[{author:'이취업',text:'기대됩니다!',date:'2024-08-11'},{author:'박준비',text:'포트폴리오 열심히 준비해야겠네요',date:'2024-08-12'}] },
  { id:4, cat:'free', title:'1학기 수강 후기 - 리액트 수업 강추합니다', author:'웹개발러', date:'2024-08-08', views:98, content:'이번 학기에 리액트 수업을 들었는데 정말 좋았습니다.\n\n교수님이 실무 경험이 많으셔서 실제 개발 현장에서 쓰는 패턴들을 많이 알려주셨어요. 특히 Custom Hook과 Context API 파트가 인상적이었습니다.\n\n다음 학기에 Node.js 수업도 들을 예정인데 기대됩니다!', comments:[{author:'같이들은학생',text:'맞아요 진짜 좋은 수업이었어요!',date:'2024-08-09'}] },
  { id:5, cat:'free', title:'해커톤 참가 후기 - 밤새 코딩의 추억', author:'코딩마니아', date:'2024-08-05', views:145, content:'지난 7월 해커톤에 참가했던 후기를 공유합니다.\n\n24시간 동안 팀원 3명과 함께 "스마트 캠퍼스" 프로젝트를 진행했습니다. React Native와 Firebase를 활용해서 재학생 생활 앱을 만들었는데, 최우수상을 받았어요!\n\n힘들었지만 정말 값진 경험이었습니다. 내년 해커톤도 꼭 참가할 예정입니다.', comments:[] },
  { id:6, cat:'qa', title:'졸업 요건 질문드립니다', author:'3학년최강자', date:'2024-08-03', views:76, content:'졸업을 위한 학점 요건과 필수 이수 과목이 어떻게 되는지 질문드립니다.\n\n학생 포털에서 확인하려 했는데 잘 모르겠어서요. IT학과 기준으로 알려주시면 감사하겠습니다!', comments:[{author:'교학처담당자',text:'안녕하세요! IT학과 졸업 요건은 총 130학점 이상 이수, 전공 필수 60학점 이상, 영어 점수 토익 700점 이상입니다. 자세한 사항은 교학처로 방문해 주세요.',date:'2024-08-04'}] },
  { id:7, cat:'qa', title:'포트폴리오 제출 형식이 어떻게 되나요?', author:'취업준비생', date:'2024-07-30', views:89, content:'취업 박람회 포트폴리오 제출 형식에 대해 궁금한데요.\n\nPDF만 가능한가요? PPT도 가능한지, 온라인 링크(GitHub 등)도 인정되는지 알고 싶습니다.', comments:[{author:'취업지원센터',text:'PDF, PPT 모두 가능하며 GitHub 링크나 개인 웹사이트 URL도 제출 가능합니다! 형식보다 내용이 중요하니 본인만의 강점을 잘 보여주세요.',date:'2024-07-31'}] },
  { id:8, cat:'free', title:'학식 추천 메뉴 공유해요!', author:'먹부림왕', date:'2024-07-25', views:203, content:'학식 메뉴 중에 제가 제일 좋아하는 것들 공유합니다!\n\n1. 화요일 돈까스 - 무조건 먹어야 함\n2. 목요일 비빔밥 - 야채 신선하고 맛있음\n3. 금요일 치킨 카레 - 학생들한테 인기 폭발\n\n학식 가격도 3,500원으로 착하고 양도 많아요!', comments:[{author:'동갑내기',text:'화요일 돈까스 완전 공감!!',date:'2024-07-26'},{author:'기숙사생',text:'저는 목요일 비빔밥파!',date:'2024-07-26'}] },
];

let currentFilter = 'all';
let currentPost = null;

function getCategoryLabel(cat) {
  const map = { notice:'공지', free:'자유', qa:'Q&A' };
  const cls = { notice:'badge-notice', free:'badge-free', qa:'badge-qa' };
  return `<span class="badge-category ${cls[cat]}">${map[cat]}</span>`;
}

function renderBoard(filter = 'all') {
  const tbody = document.getElementById('board-tbody');
  if (!tbody) return;
  const filtered = filter === 'all' ? posts : posts.filter(p => p.cat === filter);
  tbody.innerHTML = filtered.map((p, i) => `
    <tr>
      <td class="post-num">${filtered.length - i}</td>
      <td>${getCategoryLabel(p.cat)}</td>
      <td class="post-title-cell">
        <a href="#" onclick="openPost(${p.id});return false;">${p.title}</a>
        ${p.comments.length ? `<span style="color:#667eea;font-size:12px;margin-left:4px;">[${p.comments.length}]</span>` : ''}
        ${i < 2 && filter === 'all' ? '<span class="new-icon">NEW</span>' : ''}
      </td>
      <td class="post-author">${p.author}</td>
      <td class="post-date">${p.date}</td>
      <td class="post-views">${p.views}</td>
    </tr>
  `).join('');
}

function filterBoard(btn, cat) {
  document.querySelectorAll('.board-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = cat;
  renderBoard(cat);
}

function searchPosts() {
  const q = document.getElementById('search-input').value.toLowerCase();
  const filtered = posts.filter(p => p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q));
  const tbody = document.getElementById('board-tbody');
  if (!tbody) return;
  tbody.innerHTML = filtered.map((p, i) => `
    <tr>
      <td class="post-num">${filtered.length - i}</td>
      <td>${getCategoryLabel(p.cat)}</td>
      <td class="post-title-cell"><a href="#" onclick="openPost(${p.id});return false;">${p.title}</a></td>
      <td class="post-author">${p.author}</td>
      <td class="post-date">${p.date}</td>
      <td class="post-views">${p.views}</td>
    </tr>
  `).join('');
}

function openPost(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.views++;
  currentPost = post;
  document.getElementById('detail-modal-title').textContent = post.title;
  const comments = post.comments.map(c => `
    <div class="comment-item">
      <div class="comment-author">👤 ${c.author}</div>
      <div class="comment-text">${c.text}</div>
      <div class="comment-date">${c.date}</div>
    </div>
  `).join('');
  document.getElementById('post-detail-content').innerHTML = `
    <div class="post-detail-title">${post.title}</div>
    <div class="post-meta-bar">
      <span>${getCategoryLabel(post.cat)}</span>
      <span>✍️ ${post.author}</span>
      <span>📅 ${post.date}</span>
      <span>👁️ ${post.views}회</span>
      <span>💬 ${post.comments.length}개</span>
    </div>
    <div class="post-content">${post.content.replace(/\n/g,'<br/>')}</div>
    <div class="comments-section">
      <h4 class="comments-title">💬 댓글 (${post.comments.length}개)</h4>
      <div id="comments-list">${comments}</div>
      <div class="comment-input-wrap">
        <textarea id="comment-text" placeholder="댓글을 입력하세요..."></textarea>
        <button class="comment-submit" onclick="submitComment(${post.id})">댓글 등록</button>
      </div>
    </div>
  `;
  document.getElementById('detail-modal').classList.add('open');
  renderBoard(currentFilter);
}

function closeDetailModal() {
  document.getElementById('detail-modal').classList.remove('open');
}

function submitComment(postId) {
  const text = document.getElementById('comment-text').value.trim();
  if (!text) { alert('댓글을 입력해주세요.'); return; }
  const post = posts.find(p => p.id === postId);
  if (!post) return;
  const now = new Date();
  const date = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  post.comments.push({ author:'익명', text, date });
  openPost(postId);
}

function openWriteModal() {
  document.getElementById('write-modal').classList.add('open');
}

function closeWriteModal() {
  document.getElementById('write-modal').classList.remove('open');
}

function submitPost() {
  const title = document.getElementById('post-title').value.trim();
  const author = document.getElementById('post-author-input').value.trim() || '익명';
  const content = document.getElementById('post-content').value.trim();
  const cat = document.getElementById('post-category').value;
  if (!title) { alert('제목을 입력해주세요.'); return; }
  if (!content) { alert('내용을 입력해주세요.'); return; }
  const now = new Date();
  const date = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  posts.unshift({ id: Date.now(), cat, title, author, date, views:0, content, comments:[] });
  closeWriteModal();
  document.getElementById('post-title').value = '';
  document.getElementById('post-author-input').value = '';
  document.getElementById('post-content').value = '';
  renderBoard(currentFilter);
  alert('게시글이 등록되었습니다!\n\n💡 Firebase를 연동하면 실제 데이터베이스에 저장됩니다.\n   firebase-guide.html 을 확인하세요!');
}

// 모달 바깥 클릭 시 닫기
document.getElementById('write-modal')?.addEventListener('click', function(e) {
  if (e.target === this) closeWriteModal();
});
document.getElementById('detail-modal')?.addEventListener('click', function(e) {
  if (e.target === this) closeDetailModal();
});

// 초기 렌더링
renderBoard('all');
