<p align="center">
  <b>한국어</b> · <a href="#english">English</a>
</p>

# Converter

**사진, 디자인 파일, 동영상을 Mac에서 바로 원하는 형식으로 바꾸는 앱이에요.**
파일을 끌어다 놓고 형식만 고르면, 결과는 원본 옆에 저장돼요. 파일은 인터넷으로 올라가지 않고 내 Mac 안에서만 변환돼요.

<p align="center">
  <a href="https://github.com/Central-Control-Center/format-convert-service-release/releases/latest"><b>Mac용 다운로드 (Apple Silicon)</b></a>
  · <a href="#cli-설치">명령줄 도구(CLI)</a>
  · <a href="https://central-control-center.github.io/format-convert-service-release/ko/">소개 페이지</a>
  · <a href="https://github.com/Central-Control-Center/format-convert-service-release/releases">릴리스 노트</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/app-ko-dark-list.webp">
  <img alt="Converter 앱에서 HEIC, PNG, MOV, MP4, PSD, AI 파일 7개를 한 번에 변환하는 화면" src="assets/screenshots/app-ko-light-list.webp">
</picture>

## 이런 점이 좋아요

- **여러 파일을 한 번에:** 파일 여러 개나 폴더째로 넣어도 돼요. 파일마다 바꿀 형식을 따로 고를 수 있어요.
- **형식은 알아서 알아봐요:** 확장자가 아니라 파일 내용으로 원래 형식을 알아내고, 자주 쓰는 변환을 추천해 줘요.
- **내 Mac 안에서만 변환:** 업로드도, 가입도 없어요. 지금은 무료예요.
- **저장 위치와 묶기:** 원본 옆이나 원하는 폴더에 저장하고, 결과를 zip 하나로 묶을 수도 있어요. 변환 없이 폴더만 압축하는 기능도 있어요.
- **34개 언어와 다크 모드:** macOS 언어를 따라가고, 메뉴 막대의 언어 메뉴에서 바꿀 수 있어요.
- **처음 쓰는 사람도 쉽게:** 처음 실행하면 사용법 안내가 나오고, 도움말 메뉴에서 다시 볼 수 있어요.
- **터미널에서도:** 같은 변환 엔진을 쓰는 `converter` 명령어가 있어요.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/app-ko-dark-empty.webp">
  <img alt="Converter 첫 화면: 파일을 끌어다 놓는 영역과, 무엇을 무엇으로 바꿀 수 있는지 보여 주는 형식 목록" src="assets/screenshots/app-ko-light-empty.webp" width="640">
</picture>

## 지원 형식

| 원래 형식 | 바꿀 수 있는 형식 |
|---|---|
| PNG, JPG, WEBP, AVIF, GIF, BMP, TIFF | 이 목록의 다른 이미지 형식 전부 |
| HEIC (iPhone 사진) | PNG, JPG, WEBP |
| PSD (Photoshop) | PNG, JPG |
| AI (Illustrator, "PDF 호환"으로 저장한 파일) | PNG, JPG, WEBP, TIFF, PDF |
| PDF (첫 페이지) | PNG |
| MP4, MOV, MKV, WEBM, AVI | 이 목록의 다른 동영상 형식 전부 |
| MP4 | GIF |
| MP4, MOV | MP3, WAV, AAC, FLAC (소리만 추출) |

SVG 입력·출력과 오디오 파일끼리의 변환은 아직 지원하지 않아요.

## 설치

### Mac 앱

1. [최신 릴리스](https://github.com/Central-Control-Center/format-convert-service-release/releases/latest)에서 `Converter_<버전>_aarch64.dmg`를 받아요.
2. dmg를 열고 **Converter**를 **응용 프로그램** 폴더로 끌어다 놓아요.
3. 응용 프로그램에서 Converter를 열어요.

- 요구 사항: Apple Silicon(M1 이상) Mac. Intel Mac용은 아직 없어요.
- Developer ID로 서명하고 Apple 공증을 받아서, 처음 열 때 "확인되지 않은 개발자" 경고 없이 열려요.
- 받은 파일은 릴리스의 `SHA256SUMS.txt`로 확인할 수 있어요: `shasum -a 256 -c SHA256SUMS.txt`

### CLI 설치

`converter`는 Node.js 20 이상이 필요한 파일 하나짜리 명령어예요.

```sh
mkdir -p ~/.local/bin
curl -fsSL -o ~/.local/bin/converter \
  https://github.com/Central-Control-Center/format-convert-service-release/releases/latest/download/converter
chmod +x ~/.local/bin/converter
```

`~/.local/bin`이 `PATH`에 없다면 셸 설정에 추가해 주세요. 업데이트할 때도 같은 명령을 다시 실행하면 돼요.

```sh
converter ~/photo.heic -to png        # 원본 옆에 ~/photo.png
converter ./사진 -to webp             # 폴더(하위 폴더 포함) 안의 바꿀 수 있는 파일 전부
converter a.mov b.mov -to mp4 -o ~/Desktop

converter formats heic                # heic를 무엇으로 바꿀 수 있는지
converter lang en                     # 언어 바꾸기 (34개 언어, auto면 시스템 언어)
converter help                        # 사용법
```

- 결과는 원본 옆에 저장하고, 같은 이름이 있으면 `photo (1).png`처럼 새 이름을 붙여요. `-f`를 주면 덮어써요(원본은 절대 덮어쓰지 않아요).
- 동영상 변환에는 FFmpeg가 필요해요. Converter 앱이 설치돼 있으면 앱 안의 FFmpeg를 그대로 쓰고, 없으면 `PATH`의 `ffmpeg`를 써요.
- HEIC, PSD, PDF, AI 입력은 macOS의 `sips`를 써서 macOS에서만 돼요. Linux에서는 나머지 형식만 되고, Windows는 아직 지원하지 않아요.

## 자주 묻는 질문

**무료인가요?** 네, 지금은 무료예요.

**파일이 어딘가로 전송되나요?** 아니요. 변환은 모두 내 Mac에서 이뤄지고, 앱은 파일을 외부로 보내지 않아요.

**Windows나 Intel Mac용은 있나요?** 아직 없어요. 지금은 Apple Silicon Mac용 앱과 macOS·Linux용 CLI만 있어요.

**문제가 생기면 어디에 알리나요?** 이 저장소의 [Issues](https://github.com/Central-Control-Center/format-convert-service-release/issues)에 남겨 주세요.

## 이 저장소에 대해

Converter 앱과 CLI를 배포하는 저장소예요. 소스 코드는 여기에 없어요. `docs/`는 [소개 페이지](https://central-control-center.github.io/format-convert-service-release/)로, 새 버전을 낼 때 함께 갱신돼요.

## 서드파티 소프트웨어 (FFmpeg, GPLv3)

앱에는 [FFmpeg](https://ffmpeg.org)의 `ffmpeg`, `ffprobe` 실행 파일이 별도 프로그램으로 들어 있어요. 이 바이너리는 GNU General Public License v3로 배포되고, 앱은 이를 별도 프로세스로 실행해요. 사용한 빌드, 소스 링크, 체크섬은 각 [릴리스 노트](https://github.com/Central-Control-Center/format-convert-service-release/releases)에 있어요.

- 라이선스 전문: https://www.gnu.org/licenses/gpl-3.0.html
- FFmpeg 소스: https://ffmpeg.org/download.html

---

<a id="english"></a>

<p align="center">
  <a href="#converter">한국어</a> · <b>English</b>
</p>

# Converter (English)

**Convert photos, design files and videos on your Mac, in one drag.**
Drop files in, pick a format, and the results are saved next to the originals. Everything is converted on your Mac. Nothing is uploaded.

<p align="center">
  <a href="https://github.com/Central-Control-Center/format-convert-service-release/releases/latest"><b>Download for Mac (Apple Silicon)</b></a>
  · <a href="#install-the-cli">Command-line tool (CLI)</a>
  · <a href="https://central-control-center.github.io/format-convert-service-release/">Website</a>
  · <a href="https://github.com/Central-Control-Center/format-convert-service-release/releases">Release notes</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/app-en-dark-list.webp">
  <img alt="Converter converting seven HEIC, PNG, MOV, MP4, PSD and AI files at once" src="assets/screenshots/app-en-light-list.webp">
</picture>

## Why Converter

- **Many files at once:** add several files or whole folders, and choose a target format for each file.
- **Knows the format:** it reads the file's contents, not just its extension, and suggests common conversions.
- **Stays on your Mac:** no uploads, no account. Free for now.
- **Save where you want:** next to the original or in another folder, optionally bundled into one zip. You can also zip a folder without converting.
- **34 languages and dark mode:** follows your macOS language, or pick one from the Language menu in the menu bar.
- **Easy to start:** a short guide appears on first launch. Replay it from the Help menu.
- **Also in the terminal:** the `converter` command uses the same conversion engine.

## Supported formats

| From | To |
|---|---|
| PNG, JPG, WEBP, AVIF, GIF, BMP, TIFF | any other image format in this row |
| HEIC (iPhone photos) | PNG, JPG, WEBP |
| PSD (Photoshop) | PNG, JPG |
| AI (Illustrator, saved as "PDF compatible") | PNG, JPG, WEBP, TIFF, PDF |
| PDF (first page) | PNG |
| MP4, MOV, MKV, WEBM, AVI | any other video format in this row |
| MP4 | GIF |
| MP4, MOV | MP3, WAV, AAC, FLAC (audio only) |

SVG input or output, and audio-to-audio conversion, are not supported yet.

## Install

### Mac app

1. Download `Converter_<version>_aarch64.dmg` from the [latest release](https://github.com/Central-Control-Center/format-convert-service-release/releases/latest).
2. Open the dmg and drag **Converter** into **Applications**.
3. Open Converter from Applications.

- Requires an Apple Silicon (M1 or later) Mac. There is no Intel build yet.
- Signed with a Developer ID and notarized by Apple, so it opens without an "unidentified developer" warning.
- Verify the download with the release's `SHA256SUMS.txt`: `shasum -a 256 -c SHA256SUMS.txt`

### Install the CLI

`converter` is a single file that needs Node.js 20 or later.

```sh
mkdir -p ~/.local/bin
curl -fsSL -o ~/.local/bin/converter \
  https://github.com/Central-Control-Center/format-convert-service-release/releases/latest/download/converter
chmod +x ~/.local/bin/converter
```

Add `~/.local/bin` to your `PATH` if it isn't there. Run the same commands again to update.

```sh
converter ~/photo.heic -to png        # writes ~/photo.png next to the original
converter ./photos -to webp           # every convertible file in the folder (and subfolders)
converter a.mov b.mov -to mp4 -o ~/Desktop

converter formats heic                # what heic can be converted into
converter lang ko                     # switch language (34 languages; auto = system)
converter help                        # usage
```

- Results go next to the original. If the name is taken, it saves as `photo (1).png`. Use `-f` to overwrite (the input itself is never overwritten).
- Video needs FFmpeg. If the Converter app is installed, the CLI uses the FFmpeg inside it. Otherwise it uses `ffmpeg` from your `PATH`.
- HEIC, PSD, PDF and AI input use macOS `sips`, so they work on macOS only. Linux supports the other formats. Windows is not supported yet.

## FAQ

**Is it free?** Yes, it's free for now.

**Are my files sent anywhere?** No. All conversion happens on your Mac, and the app doesn't send your files anywhere.

**Is there a Windows or Intel Mac version?** Not yet. Right now there is the Apple Silicon Mac app and the CLI for macOS and Linux.

**How do I report a problem?** Open an issue in this repository's [Issues](https://github.com/Central-Control-Center/format-convert-service-release/issues).

## About this repository

This repository distributes the Converter app and CLI. The source code is not here. `docs/` is the [website](https://central-control-center.github.io/format-convert-service-release/), updated with each release.

## Third-party software (FFmpeg, GPLv3)

The app bundles [FFmpeg](https://ffmpeg.org)'s `ffmpeg` and `ffprobe` executables as separate programs. These binaries are licensed under the GNU General Public License v3, and the app runs them as separate processes. The exact build, source links and checksums are in each [release note](https://github.com/Central-Control-Center/format-convert-service-release/releases).

- License text: https://www.gnu.org/licenses/gpl-3.0.html
- FFmpeg source: https://ffmpeg.org/download.html
