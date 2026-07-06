# 🚀 GitHub 올리기 + Vercel 배포 가이드

> 본인 맥 터미널에서 진행하세요. (본인 GitHub/Vercel 로그인이 되어 있어야 해서, 이 부분은 직접 하셔야 합니다.)

## 0. (한 번만) 남아있는 깨진 git 정리

이전에 만들다 만 `.git`이 있을 수 있어요. 깔끔하게 지우고 시작합니다.

```bash
cd ~/Documents/projects/lunch-menu
rm -rf .git
```

## 1. git 커밋 만들기

```bash
git init
git add .
git commit -m "첫 커밋: 팀 점심 메뉴 추천 앱"
```

`.gitignore` 덕분에 `node_modules`, `.env.local`(API 키)은 **자동으로 제외**됩니다. ✅

## 2. GitHub에 올리기

1. https://github.com/new 접속
2. Repository name: **lunch-menu**
3. **Public/Private 선택**, "Add a README" 등은 **체크하지 말고** Create
4. 만들어진 뒤, 터미널에서:

```bash
git remote add origin https://github.com/ahbin-cho/lunch-menu.git
git branch -M main
git push -u origin main
```

(비밀번호 대신 GitHub 토큰을 물어보면, github.com 로그인 후 Settings → Developer settings → Personal access tokens 에서 발급한 토큰을 붙여넣으면 돼요. 또는 GitHub Desktop 앱을 쓰면 로그인만으로 push 가능합니다.)

## 3. Vercel 배포 (대시보드에서 클릭 몇 번)

1. https://vercel.com/new 접속
2. 방금 올린 **lunch-menu** 저장소를 Import
3. Framework는 **Next.js**로 자동 인식됨 — 그대로 두기
4. ⭐️ **배포 전에** "Environment Variables"에 아래 추가:
   - Name: `KAKAO_REST_API_KEY`
   - Value: (본인 카카오 REST API 키)
5. **Deploy** 클릭

> `.env.local`은 git에 안 올라가므로, Vercel에는 위처럼 환경변수를 **직접 등록**해야 실제 검색이 동작해요. 등록 안 하면 배포는 되지만 샘플 데이터로만 나옵니다.

## 참고

- 우리 앱은 카카오 **REST API를 서버(API 라우트)에서** 호출하므로, 카카오 개발자 콘솔에 도메인(플랫폼)을 따로 등록할 필요가 없습니다. 배포 후 바로 실제 검색이 됩니다.
- 이후에는 코드 수정 → `git push`만 하면 Vercel이 **자동 재배포**해요.
- 브라우저 GPS(현재 위치)는 Vercel 배포가 https라서 정상 동작합니다.
