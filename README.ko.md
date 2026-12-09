# oh-my-pi (OMP) — 개요와 시작 안내

[English](https://github.com/remorser58/oh-my-pi/blob/main/README.en.md) · [日本語](https://github.com/remorser58/oh-my-pi/blob/main/README.ja.md) · [한국어](https://github.com/remorser58/oh-my-pi/blob/main/README.ko.md) · [简体中文](https://github.com/remorser58/oh-my-pi/blob/main/README.zh-CN.md)

OMP는 파일 편집, 언어 서버, 디버거, 모델 제공자와 서브에이전트를 하나의 작업 환경에 연결하는 터미널 AI 코딩 에이전트입니다.

이 포크의 핵심을 정리한 안내이며 기존 README 전체 번역은 아닙니다.

이 저장소의 원본 프로젝트: [can1357/oh-my-pi](https://github.com/can1357/oh-my-pi).

## 주요 기능

- 기본 도구로 프로젝트 파일을 읽고 검색하고 편집합니다.
- 모델 대화 안에서 언어 서버와 디버거 기능을 사용합니다.
- 스킬, MCP 서버, 제공자 설정으로 기능을 확장합니다.

## 시작 방법

기본 README에서 설치 방법을 선택하세요. 아래 명령은 이 포크를 빌드하지 않고 원본 프로젝트의 배포 패키지를 설치합니다. 모델 작업을 시작하기 전에 Providers 문서에 따라 제공자를 설정하세요.

```sh
bun install -g @oh-my-pi/pi-coding-agent
```

## 요구사항과 지원 범위

README는 macOS, Linux, Windows 설치 경로를 안내합니다. 패키지 설치에는 Bun 1.4.4 이상이 필요합니다. 모델 접근 권한과 선택적인 네이티브 도구는 사용하는 제공자와 환경에 따라 달라집니다.

## 자주 묻는 질문

### 저장소를 복제하면 모델 계정도 제공되나요?

아니요. 모델 접근은 별도로 설정합니다. Providers 문서에서 외부 서비스, 로컬 엔진과 인증 정보를 안내합니다.

### 기본 도구 외의 기능은 어떻게 추가하나요?

MCP 설정과 확장 문서를 확인하세요. 실제로 사용 가능한 도구는 연결한 서버와 확장에 따라 달라집니다.

## 원문과 참고 문서

- [README.md](https://github.com/remorser58/oh-my-pi/blob/main/README.md)
- [docs/providers.md](https://github.com/remorser58/oh-my-pi/blob/main/docs/providers.md)
- [docs/mcp-config.md](https://github.com/remorser58/oh-my-pi/blob/main/docs/mcp-config.md)
- [docs/extensions.md](https://github.com/remorser58/oh-my-pi/blob/main/docs/extensions.md)
- [LICENSE](https://github.com/remorser58/oh-my-pi/blob/main/LICENSE)

참고한 소스 기준: [72c608d70e70](https://github.com/remorser58/oh-my-pi/commit/72c608d70e702e7938722c74d384b66f5c869d92).
