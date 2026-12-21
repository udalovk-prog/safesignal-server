
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

// Киевская область — позиция 10 в списке областей
const KYIV_OBLAST_INDEX = 10;

app.get("/api/status", async (req, res) => {
  try {
    if (!process.env.ALERTS_TOKEN) {
      return res.status(500).json({
        error: "Не задан API-токен"
      });
    }

    const response = await fetch(
      "https://api.alerts.in.ua/v2/iot/active_air_raid_alerts_by_oblast.json",
      {
        headers: {
          Authorization: `Bearer ${process.env.ALERTS_TOKEN}`
        }
      }
    );

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Не удалось получить данные API"
      });
    }

    const data = await response.json();

    // API возвращает строку статусов областей
    const statuses = typeof data === "string"
      ? data
      : data.states;

    if (
      typeof statuses !== "string" ||
      statuses.length <= KYIV_OBLAST_INDEX
    ) {
      return res.status(502).json({
        error: "Неизвестный формат ответа API"
      });
    }

    const code = statuses[KYIV_OBLAST_INDEX];

    let status = "unknown";

    if (code === "R" || code === "Y") {
      status = "alert";
    } else if (code === "P") {
      status = "partial";
    } else if (code === "N") {
      status = "safe";
    }

    res.json({
      region: "Київська область",
      status,
      updatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Ошибка получения данных"
    });
  }
});

app.listen(PORT, () => {
  console.log(`SafeSignal server: http://localhost:${PORT}`);
});
