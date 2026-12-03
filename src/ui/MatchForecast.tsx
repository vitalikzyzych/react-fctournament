import ClubLabel from "./ClubLabel";

import type { IClub, IMatchPrediction } from "@/domain";
import { formatPercent } from "@/utils";

interface IMatchForecastProps {
  prediction: IMatchPrediction;
  home: IClub | undefined;
  away: IClub | undefined;
}

/**
 * Who wins the match: the chance of a home win, a draw and an away win, as a
 * split bar in the players' colours.
 */
const MatchForecast = ({ prediction, home, away }: IMatchForecastProps) => (
  <div
    className="tie-chance"
    title="Прогноз за голами обох клубів у цьому турнірі: забиті й пропущені за матч, з поправкою на середній рівень турніру."
  >
    <div className="flex align-items-center justify-content-between gap-2 text-xs">
      <span className="text-500 font-semibold">Хто виграє матч</span>
      <span className="text-500">нічия {formatPercent(prediction.draw)}</span>
    </div>
    <div className="tie-chance__row">
      <span className="tie-chance__side min-w-0">
        {home && (
          <ClubLabel name={home.name} clubId={home.id} owner={home.owner} />
        )}
        <span className="tie-chance__value">
          {formatPercent(prediction.home)}
        </span>
      </span>
      <span className="versus-bar tie-chance__bar">
        <span
          className={home?.owner === "V" ? "versus-bar__v" : "versus-bar__s"}
          // Computed widths: the three outcome chances.
          style={{ width: `${prediction.home * 100}%` }}
        />
        <span
          className="versus-bar__draw"
          style={{ width: `${prediction.draw * 100}%` }}
        />
        <span
          className={away?.owner === "S" ? "versus-bar__s" : "versus-bar__v"}
          style={{ width: `${prediction.away * 100}%` }}
        />
      </span>
      <span className="tie-chance__side tie-chance__side--end min-w-0">
        <span className="tie-chance__value">
          {formatPercent(prediction.away)}
        </span>
        {away && (
          <ClubLabel
            name={away.name}
            clubId={away.id}
            owner={away.owner}
            badgePosition="end"
          />
        )}
      </span>
    </div>
  </div>
);

export default MatchForecast;
