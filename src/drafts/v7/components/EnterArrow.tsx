/** 계열사 사이트로 들어가는 버튼의 화살표 — 새 탭으로 열리는 링크에만 쓴다 */
export default function EnterArrow({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 18 18" width={size} height={size} fill="none" aria-hidden="true" className="v7-enter-arrow shrink-0">
      <path d="M4.5 13.5 13.2 4.8M6 4.5h7.5V12" stroke="currentColor" strokeWidth="2.3" strokeLinecap="square" />
    </svg>
  );
}
