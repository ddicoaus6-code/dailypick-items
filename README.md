# DailyPick · 자취·생활꿀템 큐레이션

쿠팡 파트너스 자취·생활꿀템 21선을 에디토리얼 매거진/셀렉트샵 톤으로 모아 보여주는 정적 사이트입니다.
(블랙 `#0A0A0A` · 화이트 `#FFFFFF` · 본 `#F6F5F0` · 옐로 포인트 `#FFD400`)

- **사이트**: https://ddicoaus6-code.github.io/dailypick-items/
- **저장소**: `ddicoaus6-code/dailypick-items` (public)
- **로컬 작업 경로**: `work/dailypick-site/`
- **데이터 원본**: `data.json` (아래 스키마)
- **매 실행 기록**: `scheduled-actions/🧵-쿠팡-스레드-꿀템-초안/notes.md`

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 홈페이지 뼈대 — 쿠팡 파트너스 고지 바, 스티키 헤더, 스플릿 히어로, 카테고리 필터, 에디터 픽 3선, 카탈로그(탭·정렬·검색), 고르는 기준·대가성 고지 박스, JOURNAL, 푸터 |
| `styles.css` | 블랙·화이트·옐로 에디토리얼 디자인 시스템 (Outfit + Nanum Myeongjo + Pretendard, 1px 헤어라인, 모바일·태블릿·데스크톱 반응형) |
| `app.js` | `data.json` 로드, 히어로 통계 계산, 카테고리 필터·검색·정렬, 에디터 픽/카드 렌더, 스크롤 리빌 |
| `data.json` | 상품 21개 + 사이트 메타 + 카테고리 정의 (매 갱신 시 이 파일만 수정) |
| `assets/img/items/*.jpg` | 상품 카드 대표 이미지 21장 (900×900 JPEG, `다운로드 → 900px 리사이즈`) |
| `assets/img/hero-blanket.jpg` | 히어로 대표 이미지 (코멧 극세사 블랭킷 라이프스타일 컷) |
| `assets/img/journal-lamp.jpg` | JOURNAL 피처 이미지 (홈플래닛 LED 스탠드 사용 컷) |
| `assets/img/og-cover.jpg` | OG 대표 커버 1200×630 |
| `favicon.svg` | 블랙 스퀘어 + 옐로 D 모노그램 |
| `.nojekyll` | GitHub Pages Jekyll 처리 생략 |

## 화면 구성

1. **최상단 쿠팡 파트너스 고지 바** — "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다." (푸터·고르는 기준 섹션에도 동일 문구 표시)
2. **스티키 헤더** — DailyPick 워드마크(옐로 언더라인) + 카테고리 내비 + 검색 패널 + 모바일 풀스크린 메뉴
3. **스플릿 히어로** — "자취방이 조금 더, 살기 좋아지는 것들." + 4칸 인덱스(등록 아이템·최고 할인·최저가·모은 후기) / 4:5 라이프스타일 컷 + 옐로 스티커
4. **옐로 마퀴 티커 → 카테고리 퀵 필터** — `전체 / 겨울·난방 / 주방·식기 / 청소·정리 / 욕실·생활` (개수 표시, 클릭 시 카탈로그로 스크롤 + 필터 적용)
5. **EDITOR'S PICK 3선** — 이번 주 대표 3개(02 스팀다리미 · 03 샤워기 · 01 온풍기 순위는 `pickRank` 기준). 큰 이미지 + 할인 배지 + 한 줄 포인트 + 아쉬운 점 + 가격 + 두 버튼
6. **THE SELECTION 카탈로그** — 카테고리 탭(개수), 정렬(추천·신상품·낮은 가격·높은 가격·할인율·후기 많은순·평점 높은순), 헤더 검색과 연동. 카드마다:
   - 대표 이미지 · 카테고리 라벨 · 할인율 배지(`64% OFF`) · NO.번호
   - 브랜드 · 상품명 · 옵션 · **한 줄 핵심 포인트(옐로 바)** · **아쉬운 점 한 줄**
   - 평점 ★ · 후기 수 · 판매가/정가/할인율/옵션 메모
   - **쿠팡 최저가 보러가기**(`rel="sponsored nofollow noopener"`) + **솔직 후기 보기**(블로그스팟 원문)
7. **HOW WE PICK** — 블랙 섹션. 후기 우선·단점 표기·공식 파트너스 링크 원칙 + 옐로 대가성 고지 박스
8. **JOURNAL** — 블로그스팟 피처 카드 + 티스토리·스레드 채널 리스트
9. **푸터** — 브랜드·둘러보기·채널·고지. 가격/평점 기준일과 "직접 사용 후기가 아님" 안내

## `data.json` 스키마

```json
{
  "site": {
    "name": "DailyPick",
    "title": "DailyPick · 자취·생활꿀템 큐레이션",
    "tagline": "자취방이 조금 더, 살기 좋아지는 것들.",
    "description": "…",
    "updated": "2026-12-21",
    "issue": "ISSUE 01",
    "updatedAt": "2026-12-21T12:30:00+09:00",
    "disclosure": "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.",
    "channels": [
      { "name": "블로그스팟 · 자취·생활꿀템 노트", "url": "https://play-pgill-note.blogspot.com", "note": "상품별 솔직 후기 원문" },
      { "name": "티스토리 · 자취·생활꿀템 노트", "url": "https://play-pgill.tistory.com", "note": "매일 저녁 한 편" },
      { "name": "스레드 · @play_pgill", "url": "https://www.threads.com/@play_pgill", "note": "짧은 꿀팁과 링크" }
    ],
    "sources": "가격·할인율·평점·후기 수는 2026.12.21 확인 기준이며, 판매처 사정에 따라 달라질 수 있습니다.",
    "disclaimer": "본 사이트의 상품 정보는 구매자 후기와 공개 스펙을 정리한 것으로, 직접 사용 후기가 아닙니다."
  },
  "categories": [
    { "id": "all", "label": "전체", "en": "ALL" },
    { "id": "winter", "label": "겨울·난방", "en": "WINTER" },
    { "id": "kitchen", "label": "주방·식기", "en": "KITCHEN" },
    { "id": "clean", "label": "청소·정리", "en": "CLEAN" },
    { "id": "living", "label": "욕실·생활", "en": "LIVING" }
  ],
  "items": [
    {
      "no": 1,
      "id": "philips-gc026",
      "brand": "PHILIPS",
      "name": "보풀제거기 GC-026",
      "option": "블루",
      "fullName": "필립스 보풀제거기 GC-026, 블루",
      "category": "living",
      "categoryLabel": "욕실·생활",
      "price": 9520,
      "priceLabel": "9,520원",
      "priceNote": "",
      "originalPrice": null,
      "discountRate": null,
      "rating": null,
      "reviews": 40000,
      "point": "분당 8,800회 3중 칼날, AA 건전지 일체형이라 …",
      "caution": "소리가 꽤 크고, 오래 돌리면 본체에 열감이 올라와요.",
      "link": "https://link.coupang.com/a/jzZgcaQoQS",
      "blog": "https://play-pgill-note.blogspot.com/2026/12/gc-026.html",
      "image": "assets/img/items/philips-gc026.jpg",
      "imageAlt": "필립스 GC-026 보풀제거기 블루",
      "date": "2026-12-18",
      "tags": ["보풀제거기", "니트관리", "가성비"],
      "featured": false
    }
  ]
}
```

### 필드 규칙
- `category`: `winter` · `kitchen` · `clean` · `living` 중 하나 (`categoryLabel`은 앱이 자동 매핑)
- `price`: 현재 판매가(원, 숫자). `priceNote`는 옵션가·와우가·쿠폰 등 보조 문구
- `originalPrice`/`discountRate`: 할인 정보가 없으면 `null`
- `rating`: 평점이 확인되지 않으면 `null` (예: GC-026 — 카드에서 별점 없이 후기 수만 표시)
- `reviews`: 후기 수(숫자). 1만 이상은 `5.2만`, 1만 미만은 `7,200+` 형태로 자동 표기
- `point`: 카드의 한 줄 핵심 포인트 / `caution`: "아쉬운 점" 한 줄 (필수)
- `link`: 쿠팡 파트너스 단축 링크(`https://link.coupang.com/a/...`) / `blog`: 블로그스팟 공개 글 URL
- `image`: `assets/img/items/{id}.jpg` (900×900, 흰 배경 JPEG)
- `no`: 노출 순번(작을수록 추천순 앞). 신규 상품은 마지막 번호로 추가
- `featured`·`pickRank`: 에디터 픽 3선 지정 (현재 1=온풍기, 2=스팀다리미, 3=샤워기)
- `site.updated` 변경 시 푸터의 UPDATED 날짜가 자동 갱신됩니다.

## 갱신 방법 (쿠팡 꿀템 정기 루틴 연동)

매 회차(08:00 / 12:00 / 18:00 / 21:00) `notes.md`에 기록한 새 상품 2개를 아래 순서로 반영합니다.

1. 상품 대표 이미지를 `900×900` JPEG로 변환해 `assets/img/items/{id}.jpg`로 저장
2. `data.json`의 `items` 배열 끝에 새 항목 추가(`no`는 이어서 증가, `date`는 오늘 날짜). `site.updated`도 오늘 날짜로 변경
3. 로컬 확인: `cd work/dailypick-site && python3 -m http.server 8000` → `http://localhost:8000`
4. 배포:
   - GitHub 연결(`gh`)에 `dailypick-items` 저장소 쓰기 권한이 열려 있으면: `git add -A && git commit -m "data: YYYY-MM-DD 꿀템 2개 추가" && git push`
   - 권한이 닫혀 있으면(현재 상태): 브라우저 GitHub 로그인 세션으로 `github.com/ddicoaus6-code/dailypick-items`에 들어가 `data.json`·새 이미지 파일을 업로드하고 Commit. GitHub Pages가 1~2분 안에 반영합니다.
5. 배포 후 공개 페이지에서 새 카드가 보이는지 확인합니다.

### 배포 권한 메모 (2026-12-21 확인)
- Pickle GitHub 연결(`@ddicoaus6-code`, GitHub App `pickle`)은 `repository_selection: "selected"` 상태이며 표시되는 저장소는 `reward-pick` 하나뿐입니다. `gh repo create`는 `CreateRepository` 권한 없음(`Resource not accessible by integration`)으로 실패합니다.
- 새 저장소 `dailypick-items`를 만들고 자동 `git push`까지 하려면 GitHub 연결 설정에서 이 저장소를 추가하거나 "All repositories"로 바꾸고 Contents 쓰기(현재 `contents: write` 권한 자체는 있음)를 허용해야 합니다.
- 현재는 저장소 생성·파일 업로드·Pages 활성화를 브라우저의 GitHub 로그인 세션으로 처리했습니다. 이후 자동 갱신을 쓰려면 위 권한 추가가 필요하며, 그 전까지는 브라우저 업로드 대체 경로를 씁니다.

## 로컬 확인
```bash
cd work/dailypick-site
python3 -m http.server 8000
# → http://localhost:8000
```
