import styles from "../page.module.css";

const TICKER_TEXT = "SEE MORE ABT ME";
const LINKEDIN_URL = "https://linkedin.com/in/";

export default function SeeMoreButton() {
  return (
    <a
      href={LINKEDIN_URL}
      className={styles.seeMoreButton}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${TICKER_TEXT} on LinkedIn`}
    >
      <span className={styles.tickerMeasure} aria-hidden="true">
        {TICKER_TEXT}
      </span>
      <span className={styles.tickerViewport}>
        <span className={styles.tickerTrack}>
          <span className={styles.tickerCopy}>{TICKER_TEXT}</span>
          <span className={styles.tickerCopy} aria-hidden="true">
            {TICKER_TEXT}
          </span>
        </span>
      </span>
    </a>
  );
}
