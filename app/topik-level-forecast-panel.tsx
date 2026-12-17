import { buildTopikLevelForecasts } from "./topik-level-forecast";

export function TopikLevelForecastPanel({ score, section, level }: { score: number; section: string; level: string }) {
  const currentSection = section === "듣기" ? "Nghe" : "Đọc";
  const isTopikOne = level === "TOPIK I";
  const forecasts = buildTopikLevelForecasts(score, level);
  const estimatedTotal = forecasts[0]?.estimatedTotal ?? 0;

  return (
    <section className="topik-forecast" aria-labelledby="topik-forecast-title">
      <div className="topik-forecast-heading">
        <div>
          <span className="topik-forecast-kicker">ĐÁNH GIÁ THAM KHẢO</span>
          <h2 id="topik-forecast-title">Khả năng đạt TOPIK {isTopikOne ? "1–2" : "3–6"}</h2>
        </div>
        <p>Từ điểm {currentSection} {score}/100<strong>Tổng ước tính {estimatedTotal}/{isTopikOne ? 200 : 300}</strong></p>
      </div>
      <div className="topik-forecast-list">
        {forecasts.map((forecast) => (
          <article className="topik-forecast-row" key={forecast.level}>
            <div className="topik-forecast-level"><span>TOPIK</span><strong>{forecast.level}</strong><small>Mốc {forecast.passScore}/{isTopikOne ? 200 : 300}</small></div>
            <div className="topik-forecast-detail">
              <div className="topik-forecast-readiness"><span>Mức đạt tham khảo</span><strong>{forecast.readinessPercent}%</strong></div>
              <progress aria-label={`Khả năng đạt TOPIK ${forecast.level}: ${forecast.readinessPercent}%`} max={100} value={forecast.readinessPercent} />
              <p className={forecast.achievable ? "topik-forecast-targets" : "topik-forecast-unreachable"}>
                {forecast.achievable
                  ? `Cần thêm khoảng ${forecast.remainingCombined} điểm từ các phần còn lại.`
                  : `Còn thiếu khoảng ${forecast.shortfallAfterMaximum} điểm ngay cả khi đạt tối đa 200 điểm ở các phần còn lại.`}
              </p>
            </div>
          </article>
        ))}
      </div>
      <p className="topik-forecast-note">Đây là mức tham khảo dựa trên điểm phần hiện tại, không phải dự báo chính thức.{!isTopikOne && " TOPIK II còn có phần Viết."}</p>
    </section>
  );
}
