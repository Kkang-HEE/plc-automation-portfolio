# 이강희 프로젝트 포트폴리오

PLC·HMI 기반 소재 분류·가공·적재 자동화 시스템의 공정 구성, 제어 내용과 문제 해결 기록을 정리한 정적 웹사이트입니다.

## 사진·영상 추가

1. 사진이나 MP4 파일을 `assets/`에 넣습니다.
2. `content.js`에서 해당 항목의 `image` 또는 `video`에 경로를 적습니다. YouTube 영상 주소도 사용할 수 있습니다.
3. 실제 시험 결과를 확인한 뒤 `results.operation`, `results.repeat`를 수정합니다.
4. 최종 PDF로 `assets/portfolio.pdf`를 교체합니다.

| 항목 | 자료 |
| --- | --- |
| demo | 전체 자동 공정 시연 |
| classification | 금속·비금속 판별과 분기 |
| stacking | 흡착·층별 적재·중간 복귀 |
| hmiMain / hmiServo / hmiAlarm | 최종 HMI 화면 |
| interlock | M61 오류 지속·해소·재개 시험 |

비어 있는 항목은 촬영 준비 안내로 표시됩니다. `image`와 `video`를 함께 입력하면 영상이 우선이며, MP4의 경우 이미지는 대표 프레임으로 사용됩니다.

## GitHub Pages

저장소 Settings > Pages에서 Deploy from a branch, main, /(root)를 선택합니다. 외부 라이브러리와 빌드 과정이 필요 없습니다. 하위 저장소 주소에서도 동작하도록 모든 파일은 상대 경로를 사용합니다.

## 근거와 검증 범위

개인 최종 프로젝트 자료와 최신 M61 수정·GX Simulator2 검증 기록을 바탕으로 작성했습니다. 실장비 전체 운전, 반복 성공률과 Tact는 촬영·측정 후 확정합니다. 장비 사진은 제공된 구성 참고 사진입니다. 서보 오류를 실제 장비에 강제로 발생시키는 안내는 포함하지 않습니다.
