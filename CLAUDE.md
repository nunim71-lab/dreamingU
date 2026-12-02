# 작업 메모 (Claude용)

- 앱 이름은 **꿈꾸는부엉이** (2.2부터, 붙여 씀. 예전 이름 "꿈탐정 부엉"). 캐릭터는 황금 망토를 두른 신비로운 하얀 부엉이 탐정 **"부엉"**(화면에서는 "부엉 탐정"). 내부 이름(저장소 dreamingU, IndexedDB 이름 dreamingU, 내보내기 app 값 dreamingU)은 바꾸지 않음: 바꾸면 휴대폰 꿈 일기를 못 읽음. 저장소 이름은 `dreamingU`. 사용자는 개발자가 아님. 설명은 쉬운 한국어로, 단계별로.
- 사용자 환경: 윈도우 PC, 크롬. `start.bat` / `make-shortcut.bat` 로 실행. 같은 사용자의 다른 앱 **재잘이**(`nunim71-lab/jaejali`, 3000번 주소)와 따로 움직임 (꿈꾸는부엉이는 3100번).
- 할 일 목록은 `다음-업데이트.md` 를 먼저 확인.
- **빌드 번호는 세 칸 방식 (2.3 다음부터, 사용자 결정)**: `앞.가운데.뒤`
  - **새 기능** → 가운데 +1, 뒤는 0 (2.3 → **2.4.0** → 2.5.0)
  - **작은 고침**(버그·오타·장소 하나 추가 등) → 뒤 +1 (2.4.0 → 2.4.1 → 2.4.2)
  - **아주 큰 변화**(휴대폰 버전 같은) → 앞 +1 (3.0.0), **사용자에게 물어보고**
  - 바꿀 곳: `package.json` 의 `build`, `다음-업데이트.md` 의 "현재 빌드"와 "업데이트 기록" 표, `docs/index.html` 의 `icon.png?v=…`(2곳, 화면이 이걸로 빌드 번호를 읽음)
  - 스토어에 올리게 되면: 사람이 보는 버전은 이 번호, 기계용 번호(versionCode 등)는 1, 2, 3… 따로
- 외부 라이브러리 없이 Node.js 내장 기능만 사용. 테스트: `npm test`.
- 꿈 분석은 Claude API(`docs/js/claude.js`, 내장 fetch, 휴대폰에서는 브라우저가 바로 부름). 수사 보고서는 쉬운 문장으로, `<분석심리학>` 과 `<천궁도>` 두 부분으로 따로 (`docs/js/report.js` 가 나눔). API 키 없이 **Claude 구독** 으로도 분석: `[📋 Claude에게 물어볼 글 복사]` → claude.ai → 답을 붙여넣기 (`/api/dreams/:id/prompt`, `/report`). 이때는 `【분석심리학】` 같은 표시 줄을 씀 (화면에서 복사하면 `<꼬리표>` 가 사라질 수 있어서). 차트 계산은 `docs/js/astro.js`, 무료 기본 풀이는 `docs/js/reading.js` (둘 다 브라우저와 함께 씀).
- **부엉이 해석 관점 (사용자가 정함, 2.5.1, 함부로 바꾸지 않기)**: 사용자는 분석심리학·꿈분석·정신분석학을 배운 사람. 융의 이론에 충실할 것. 기본 관점은 사용자 문장 그대로 **"꿈은 의식에 대한 보상이며 비판이고, 대극의 통합을 목표로 삼는다"**. 융의 꿈 분석 태도(겸손·선입견 없이·이미지에 머물기·대화·삶으로), 보상 세 방식, 목적론, 극 구조, 해몽 사전식 고정 뜻 금지, 해석은 가설, 위로성 결론 금지(위기 신호엔 돌봄 먼저). `docs/js/claude.js` 의 DETECTIVE_SYSTEM·PATTERN_SYSTEM 을 고칠 땐 이 관점을 지키고, `test/claude.test.js` 가 확인함.
- 꿈 일기·API 키는 사용자 컴퓨터의 `data/` 폴더에만 (깃에 올리지 않음).
- **2.0 구조**: 화면·두뇌는 `docs/` (GitHub Pages 로 휴대폰 버전: https://nunim71-lab.github.io/dreamingU/). `docs/js/app.js` 가 두뇌(모든 /api 처리)이고, 컴퓨터 버전 `src/server.js`(data 폴더)와 휴대폰 버전 `docs/js/local.js`(브라우저 IndexedDB)가 함께 씀. 화면은 `./api/status` 가 되면 컴퓨터 모드, 아니면 휴대폰 모드 (https 면 바로 휴대폰 모드). `docs/sw.js` 는 휴대폰 전용(오프라인·자동 업데이트, 화면 파일을 새로 추가하면 SHELL 목록에도 넣기). 화면의 빌드 번호는 `icon.png?v=…` 에서 읽음. 꿈 일기 옮기기: `/api/export`, `/api/import` (같은 id 는 분석·메모를 따로 비교해 각각 더 최근 것). 나의 메모: `/api/dreams/:id/memo` (memo, memoAt), 화면에서 0.8초 뒤·화면 떠날 때 자동 저장, Claude 프롬프트에는 넣지 않음. 지운 꿈은 `settings.deleted`(id→시각)로 기억해 export/import 에 실음.
- **지인용 (2.4.0)**: 처음 열면 사용법 안내 4장(localStorage `dreamingU:welcomed`), 앱 안 브라우저(카톡 등) 감지 → 외부 브라우저 안내(`kakaotalk://web/openExternal?url=`), 의견·풀이 신고·친구 소개는 navigator.share(없으면 복사), 신고 글에 꿈 내용은 넣지 않음. 개인정보 안내 `docs/privacy.html`(내용이 바뀌면 함께 고치기). 설정의 API 키·동기화는 `🔧 고급 설정`(details#advanced, 쓰고 있으면 펼침).
- **자동 동기화 (2.3)**: `docs/js/sync.js` — 사용자 깃허브 비공개 저장소의 `dreamingU-diary.enc.json` 하나에 export 를 (차트 빼고) gzip → AES-256-GCM(PBKDF2-SHA256 25만 번) 으로 잠가 저장. 순서: 읽기 → 풀어서 /api/import → /api/export 와 내용이 다르면 잠가서 PUT(sha), 409/422 면 다시. 설정(저장소·fine-grained 토큰·비밀번호)은 화면의 localStorage `dreamingU:sync` 에만. 화면은 꿈 일기가 바뀌는 요청 뒤 2.5초, 열 때, 앱으로 돌아올 때(30초 넘으면) 맞춤. 동기화가 부르는 api 는 rawApi (다시 예약하지 않게). 시험: `test/sync.test.js`(깃허브 흉내).
- **꿈 의뢰함 (2.5.0)**: 시청자 꿈 의뢰는 구글 폼 → 사용자 구글 계정의 Apps Script 웹 앱(`doGet?key=` 가 폼 응답을 JSON 으로, 코드 사본은 이 저장소의 `tools/dream-inbox.gs` 와 유튜브 프로젝트 파일 `dream-inbox/Code.gs`) → 화면이 직접 fetch(주소·열쇠는 localStorage `dreamingU:inbox` 에만) → `POST /api/requests/import` 가 꿈으로 바꿈(`requestToDream`, id `req-…`, 질문 제목의 낱말로 칸을 찾음). 받은 의뢰는 `dream.client`(responseId·gender·age·email·consent·receivedAt) 가 있고, `ownDreams()` 로 통계·종합 분석·참고 꿈에서 뺌. 요즘의 일(note) 최대 4000자. **이 기능을 고치기 전에 반드시 `꿈의뢰함-인수인계.md` 를 먼저 읽기** (사용자 요청). 비밀 열쇠가 든 의뢰함 주소(`…/exec?key=…`)는 저장소·커밋·문서에 **절대 적지 않기** (공개 저장소). Claude 프롬프트에는 의뢰인의 연령대·성별만 넣고 이메일은 넣지 않음. 폼 문구를 고칠 때 `requestToDream` 이 찾는 낱말(성별, 연령, 제목, 언제, 꿈 내용, 느낌, 전후, 요즘, 떠오르는, 이메일, 동의)은 남기기.
