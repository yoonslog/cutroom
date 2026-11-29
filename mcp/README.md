# Velo MCP 서버

Claude 같은 AI가 Velo 영상 편집기를 직접 편집합니다 (자막 추가, 자르기, 이동, 삭제, 효과·마스크·키프레임, 스크린샷 확인 등 25개 도구).

1. Node.js 18 이상 설치 후 `velo-mcp.js` 내려받기: https://yoonslog.github.io/cutroom/download/velo-mcp.js
2. Claude Desktop `claude_desktop_config.json`:
   `{"mcpServers":{"velo":{"command":"node","args":["C:\\경로\\velo-mcp.js"]}}}`
   Claude Code: `claude mcp add velo -- node /경로/velo-mcp.js`
3. Claude 재시작 → Velo 편집기에서 작품을 열고 위쪽 **🤖 AI 연결** 버튼 → 연결 켜기.

서버는 `127.0.0.1:52818`(내 컴퓨터 안)에서만 대기하며, Velo 사이트/앱에서 오는 연결만 받습니다. 포트 변경: 환경변수 `VELO_MCP_PORT`.
