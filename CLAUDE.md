# 청라 SK V1 (skv1.site) — Claude Code 작업 규칙 v1 (2026-12-04)

## 이 저장소는 공개다
- 누구나 읽을 수 있다. 공개 승인된 문구 외에 내부 조건·메모·배포 기록·담당자 정보를 적지 않는다(`docs/condition-popup.md`).
- 현행 기준표, 운영 배포, 롤백 지점은 비공개 저장소 `yisim817-byte/cheongna-skv1-landing`의 `STATE.md`와 `PROJECT_HANDOFF.md`에 있다. 작업 전에 그 저장소를 함께 열어 읽는다.

## 작업 순서
1. 현재 운영 배포를 확인하고 비공개 `STATE.md`에 롤백 지점으로 적는다.
2. 운영 커밋을 조상으로 둔 작업 브랜치에서 수정한다. 운영 브랜치·main에 직접 올리지 않는다.
3. 빌드를 확인하고 프리뷰 링크와 주요 화면 확인 결과를 보고한다.
4. 사용자가 「배포승인」 또는 「운영배포하라」고 하면 운영에 반영한다.
5. 실제 주소에서 바꾼 문구·팝업을 확인한다.

## 항상 컨펌을 받는 것
- 운영 배포, main 병합, 삭제, 메일 발송, 문자 발송, 광고·프로모션 집행, 결제·유료 생성.
- `.claude/hooks/guard.sh`가 이 작업들 직전에 확인 창을 띄운다. 이 훅을 끄거나 우회하지 않는다.

## 분양조건 팝업
- 원본은 `public/popup/skv1-popup.js` 하나다. 3개 사이트가 이 파일을 불러오므로, 고치면 세 사이트에 동시에 반영된다.
- 운영 방법은 `docs/condition-popup.md`를 따른다.

## 이 저장소 고유 규칙 (기존 AGENTS.md와 합침)
- `AGENTS.md`는 이 사이트를 처음 만든 Grok 앱빌더용 작업 계약이다. 지우거나 고치지 않는다. Claude Code로 작업할 때는 이 문서가 우선하고, `AGENTS.md`에서는 아래 저장소 구조 규칙만 따른다. 앱을 새로 만드는 절차, `/workspace` 경로, 8080 미리보기, `imagine_*` 도구 안내는 해당하지 않는다.
- 지우거나 덮어쓰지 않는 플랫폼 파일: `public/__grok/`, `server/`, `scripts/grok-pwa-*`, `src/lib`의 기존 도우미, `startup.sh`. `vite.config.ts`·`tsconfig.json`은 새로 만들지 않고, 고칠 때도 `grokPwaPlugin()`과 빌드용 nitro 설정을 유지한다.
- `src/routes/__root.tsx`에 `og:*`·`twitter:card`를 직접 넣지 않는다. 빌드 플러그인이 덮어쓴다.
- `.env` 파일을 만들지 않는다. 비밀값은 Vercel 환경변수에만 둔다.
- 패키지는 `npm install <pkg>`로 넣고 `-D`는 쓰지 않는다. 배포 설치가 `--omit=dev`라 개발용 의존성은 빠진다.
- 개발 서버는 `npm run dev`로 띄운다. `vite`를 직접 실행하지 않는다.
- 코드를 고친 뒤에는 `npm run build`와 `npm run typecheck`가 통과해야 한다.
- main은 운영보다 뒤처져 있다. main 병합으로 배포를 대신하지 않는다.

## 보고 형식
한 일 / 실제 결과 / 검증 근거 / 남은 문제 / 다음 행동. 존댓말, 결론 먼저.
