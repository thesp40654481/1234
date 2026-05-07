// ===== BOARD.JS (Apple Style) =====
let posts = [
  { id:1, cat:'notice', title:'2024학년도 2학기 수강신청 안내', author:'교학처', date:'2024-08-20', views:312, content:'2024학년도 2학기 수강신청 기간을 안내드립니다.\n\n■ 수강신청 기간: 2024년 8월 26일(월) ~ 8월 30일(금)\n■ 신청 방법: 학교 포털 로그인 → 수강신청 메뉴\n■ 유의사항: 학점 초과 신청 불가', comments:[{author:'김학생',text:'감사합니다!',date:'2024-08-21'}] },
  { id:2, cat:'notice', title:'여름방학 도서관 운영시간 변경 안내', author:'도서관', date:'2024-08-15', views:187, content:'여름방학 기간 도서관 운영시간 변경 안내.\n\n■ 평일: 09:00~18:00\n■ 주말: 휴관', comments:[] },
  { id:3, cat:'notice', title:'2024 산학협력 취업 박람회 개최 안내', author:'취업지원센터', date:'2024-08-10', views:524, content:'50개 협력 기업이 참가하는 대규모 취업 박람회!\n\n■ 일시: 2024년 9월 5일 10:00~17:00\n■ 장소: 학생회관 대강당\n■ 참여 기업: 삼성전자, 카카오, 네이버 등 50개사', comments:[{author:'이취업',text:'기대됩니다!',date:'2024-08-11'}] },
  { id:4, cat:'free', title:'1학기 수강 후기 - 리액트 수업 강추!', author:'웹개발러', date:'2024-08-08', views:98, content:'이번 학기 리액트 수업 정말 좋았습니다.\n\n교수님이 실무 경험이 많아 실제 패턴을 많이 알려주셨어요. Custom Hook, Context API 파트가 특히 좋았습니다!', comments:[{author:'동기',text:'맞아요 진짜 좋은 수업!',date:'2024-08-09'}] },
  { id:5, cat:'free', title:'해커톤 참가 후기 - 밤새 코딩의 추억', author:'코딩마니아', date:'2024-08-05', views:145, content:'지난 7월 해커톤 24시간 동안 팀원 3명과 스마트 캠퍼스 프로젝트를 완성했습니다.\n\nReact Native + Firebase로 재학생 생활 앱을 만들어 최우수상을 받았어요!', comments:[] },
  { id:6, cat:'qa', title:'졸업 요건 질문드립니다', author:'3학년최강자', date:'2024-08-03', views:76, content:'졸업을 위한 학점 요건과 필수 이수 과목이 어떻게 되는지 질문드립니다. IT학과 기준으로 알려주시면 감사합니다!', comments:[{author:'교학처',text:'IT학과 졸업 요건: 총 130학점 이상, 전공필수 60학점, 영어 토익 700점 이상입니다.',date:'2024-08-04'}] },
  { id:7, cat:'qa', title:'포트폴리오 제출 형식이 어떻게 되나요?', author:'취업준비생', date:'2024-07-30', views:89, content:'취업 박람회 포트폴리오 제출 형식이 궁금합니다. PDF만 가능한가요? GitHub 링크도 인정되나요?', comments:[{author:'취업지원센터',text:'PDF, PPT 모두 가능하며 GitHub 링크나 개인 웹사이트도 제출 가능합니다!',date:'2024-07-31'}] },
  { id:8, cat:'free', title:'학식 추천 메뉴 공유해요!', author:'먹부림왕', date:'2024-07-25', views:203, content:'학식 추천!\n\n1. 화요일 돈까스 - 무조건 추천\n2. 목요일 비빔밥 - 신선하고 맛있음\n3. 금요일 치킨 카레 - 인기 폭발\n\n가격도 3,500원으로 착해요!', comments:[{author:'동기',text:'화요일 돈까스 완전 공감!!',date:'2024-07-26'}] },
];
let curFilter='all';

function getCatBadge(cat){
  const m={notice:'공지',free:'자유',qa:'Q&A'};
  const c={notice:'cat-n',free:'cat-f',qa:'cat-q'};
  return `<span class="cat-badge ${c[cat]}">${m[cat]}</span>`;
}

function renderBoard(filter='all'){
  const tbody=document.getElementById('board-tbody');
  if(!tbody)return;
  const list=filter==='all'?posts:posts.filter(p=>p.cat===filter);
  tbody.innerHTML=list.map((p,i)=>`
    <tr>
      <td style="color:var(--gray);font-size:13px;">${list.length-i}</td>
      <td>${getCatBadge(p.cat)}</td>
      <td><a href="#" class="post-link" onclick="openPost(${p.id});return false;">${p.title}</a>${p.comments.length?`<span style="color:var(--blue);font-size:12px;margin-left:4px;">[${p.comments.length}]</span>`:''} ${i<2&&filter==='all'?'<span class="post-new">NEW</span>':''}</td>
      <td style="color:var(--gray);font-size:13px;">${p.author}</td>
      <td style="color:var(--gray);font-size:13px;">${p.date}</td>
      <td style="color:var(--gray);font-size:13px;">${p.views}</td>
    </tr>
  `).join('');
}

function filterBoard(btn,cat){
  document.querySelectorAll('.b-tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  curFilter=cat;
  renderBoard(cat);
}

function searchPosts(){
  const q=document.getElementById('search-input').value.toLowerCase();
  const list=posts.filter(p=>p.title.toLowerCase().includes(q)||p.content.toLowerCase().includes(q));
  const tbody=document.getElementById('board-tbody');
  if(!tbody)return;
  tbody.innerHTML=list.map((p,i)=>`
    <tr>
      <td style="color:var(--gray);font-size:13px;">${list.length-i}</td>
      <td>${getCatBadge(p.cat)}</td>
      <td><a href="#" class="post-link" onclick="openPost(${p.id});return false;">${p.title}</a></td>
      <td style="color:var(--gray);font-size:13px;">${p.author}</td>
      <td style="color:var(--gray);font-size:13px;">${p.date}</td>
      <td style="color:var(--gray);font-size:13px;">${p.views}</td>
    </tr>
  `).join('');
}

function openPost(id){
  const p=posts.find(x=>x.id===id);
  if(!p)return;
  p.views++;
  document.getElementById('detail-title').textContent=p.title;
  const cmts=p.comments.map(c=>`
    <div style="background:var(--light-gray,#f5f5f7);border-radius:10px;padding:14px 16px;margin-bottom:10px;">
      <div style="font-size:14px;font-weight:600;margin-bottom:4px;">👤 ${c.author}</div>
      <div style="font-size:14px;color:#1d1d1f;">${c.text}</div>
      <div style="font-size:12px;color:#6e6e73;margin-top:4px;">${c.date}</div>
    </div>
  `).join('');
  document.getElementById('detail-body').innerHTML=`
    <div style="display:flex;gap:16px;font-size:13px;color:#6e6e73;padding-bottom:16px;border-bottom:1px solid #e0e0e5;margin-bottom:24px;">
      ${getCatBadge(p.cat)}<span>✍️ ${p.author}</span><span>📅 ${p.date}</span><span>👁️ ${p.views}</span>
    </div>
    <div style="font-size:15px;line-height:1.9;min-height:150px;">${p.content.replace(/\n/g,'<br/>')}</div>
    <div style="margin-top:36px;">
      <h4 style="font-size:17px;font-weight:600;margin-bottom:14px;">💬 댓글 (${p.comments.length})</h4>
      <div id="cmt-list">${cmts||'<p style="font-size:14px;color:#6e6e73;">첫 번째 댓글을 남겨주세요.</p>'}</div>
      <div style="display:flex;gap:10px;margin-top:14px;">
        <textarea id="cmt-text" style="flex:1;padding:10px 14px;border:1px solid #e0e0e5;border-radius:10px;font-size:14px;font-family:inherit;resize:none;height:72px;outline:none;" placeholder="댓글을 입력하세요..."></textarea>
        <button onclick="submitComment(${p.id})" class="write-btn-apple" style="align-self:flex-end;padding:10px 16px;">등록</button>
      </div>
    </div>
  `;
  document.getElementById('detail-modal').classList.add('open');
  renderBoard(curFilter);
}

function closeDetailModal(){document.getElementById('detail-modal').classList.remove('open');}

function submitComment(id){
  const text=document.getElementById('cmt-text').value.trim();
  if(!text){alert('댓글을 입력하세요.');return;}
  const p=posts.find(x=>x.id===id);
  if(!p)return;
  const now=new Date();
  const date=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  p.comments.push({author:'익명',text,date});
  openPost(id);
}

function openWriteModal(){document.getElementById('write-modal').classList.add('open');}
function closeWriteModal(){document.getElementById('write-modal').classList.remove('open');}

function submitPost(){
  const title=document.getElementById('post-title').value.trim();
  const author=document.getElementById('post-author-input').value.trim()||'익명';
  const content=document.getElementById('post-content').value.trim();
  const cat=document.getElementById('post-category').value;
  if(!title){alert('제목을 입력하세요.');return;}
  if(!content){alert('내용을 입력하세요.');return;}
  const now=new Date();
  const date=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  posts.unshift({id:Date.now(),cat,title,author,date,views:0,content,comments:[]});
  closeWriteModal();
  ['post-title','post-author-input','post-content'].forEach(id=>document.getElementById(id).value='');
  renderBoard(curFilter);
  alert('게시글 등록 완료!\n\n💡 Firebase 연동 시 실제 DB에 저장됩니다.\nfirebase-guide.html 을 참고하세요!');
}

['write-modal','detail-modal'].forEach(id=>{
  document.getElementById(id)?.addEventListener('click',function(e){
    if(e.target===this) this.classList.remove('open');
  });
});

renderBoard('all');
