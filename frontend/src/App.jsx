import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";

const conversionTypes = {
  length: {
    label: "Pieds / mètres",
    icon: "↔",
    color: "#146c63",
    softColor: "#d9f0ec",
    apiCategory: "length",
    units: [
      { code: "ft", label: "Pieds", symbol: "pi" },
      { code: "m", label: "Mètres", symbol: "m" },
    ],
  },
  distance: {
    label: "Kilomètres / miles",
    icon: "⌁",
    color: "#4466a6",
    softColor: "#e8eef9",
    apiCategory: "length",
    units: [
      { code: "km", label: "Kilomètres", symbol: "km" },
      { code: "mi", label: "Miles", symbol: "mi" },
    ],
  },
  volume: {
    label: "Litres / gallons",
    icon: "◒",
    color: "#d3642f",
    softColor: "#fff0e7",
    apiCategory: "volume",
    units: [
      { code: "l", label: "Litres", symbol: "L" },
      { code: "gal", label: "Gallons US", symbol: "gal US" },
    ],
  },
};

const formatNumber = (number) =>
  new Intl.NumberFormat("fr-CA", { maximumFractionDigits: 6 }).format(number);

function MeasureGraphic({ sourceValue, result, sourceUnit, targetUnit, category }) {
  const values = [Math.abs(Number(sourceValue)) || 0, Math.abs(result) || 0];
  const max = Math.max(...values, 1);
  const config = conversionTypes[category];

  return (
    <Box
      aria-label="Comparaison graphique des mesures"
      sx={{
        mt: 3,
        p: { xs: 2, sm: 2.5 },
        borderRadius: 3,
        bgcolor: "#f8faf9",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: ".12em" }}>
        Repère visuel
      </Typography>
      <Stack spacing={2} mt={1}>
        {[
          { label: sourceUnit.symbol, value: values[0], color: config.color },
          { label: targetUnit.symbol, value: values[1], color: "#e8793e" },
        ].map((item) => (
          <Box key={item.label}>
            <Stack direction="row" justifyContent="space-between" mb={0.75}>
              <Typography variant="body2" fontWeight={700}>{item.label}</Typography>
              <Typography variant="body2" color="text.secondary">
                {formatNumber(item.value)}
              </Typography>
            </Stack>
            <Box sx={{ height: 12, bgcolor: "#e5ece9", borderRadius: 20, overflow: "hidden" }}>
              <Box
                sx={{
                  width: `${Math.max((item.value / max) * 100, item.value ? 3 : 0)}%`,
                  height: "100%",
                  bgcolor: item.color,
                  borderRadius: 20,
                  transition: "width 400ms ease",
                }}
              />
            </Box>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}

export default function App() {
  const [category, setCategory] = useState("length");
  const [from, setFrom] = useState("ft");
  const [to, setTo] = useState("m");
  const [value, setValue] = useState("10");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const currentType = conversionTypes[category];
  const sourceUnit = useMemo(
    () => currentType.units.find((unit) => unit.code === from),
    [currentType, from],
  );
  const targetUnit = useMemo(
    () => currentType.units.find((unit) => unit.code === to),
    [currentType, to],
  );

  const convert = async () => {
    if (value === "" || !Number.isFinite(Number(value))) {
      setError("Entrez une valeur numérique valide.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: currentType.apiCategory, from, to, value: Number(value) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "La conversion a échoué.");
      setResult(data.result);
    } catch (requestError) {
      setError(
        requestError instanceof TypeError
          ? "Impossible de joindre le serveur. Vérifiez que le backend est démarré."
          : requestError.message,
      );
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    convert();
    // Conversion initiale et après un changement d’unité.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, from, to]);

  const selectCategory = (_event, nextCategory) => {
    if (!nextCategory) return;
    const units = conversionTypes[nextCategory].units;
    setCategory(nextCategory);
    setFrom(units[0].code);
    setTo(units[1].code);
    setResult(null);
    setError("");
  };

  const swapUnits = () => {
    setFrom(to);
    setTo(from);
    if (result !== null) setValue(String(Number(result.toPrecision(10))));
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        py: { xs: 3, md: 7 },
        background:
          "radial-gradient(circle at 10% 5%, rgba(20,108,99,.13), transparent 30%), radial-gradient(circle at 95% 85%, rgba(232,121,62,.12), transparent 28%), #f4f7f5",
      }}
    >
      <Container maxWidth="md">
        <Stack alignItems="center" textAlign="center" spacing={1.25} mb={{ xs: 3, md: 4 }}>
          <Chip label="OUTIL DE MESURE" size="small" sx={{ fontWeight: 800, letterSpacing: ".09em", bgcolor: "primary.light", color: "primary.dark" }} />
          <Typography variant="h1" sx={{ fontSize: { xs: "2.25rem", md: "3.5rem" } }}>
            Convertissez, simplement.
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 560, fontSize: { sm: "1.08rem" } }}>
            Passez d’une unité à l’autre avec un résultat précis et un repère visuel immédiat.
          </Typography>
        </Stack>

        <Paper elevation={0} sx={{ p: { xs: 2, sm: 3.5, md: 4 }, border: "1px solid", borderColor: "rgba(23,50,77,.09)", boxShadow: "0 24px 70px rgba(23,50,77,.10)" }}>
          <ToggleButtonGroup
            value={category}
            exclusive
            onChange={selectCategory}
            fullWidth
            aria-label="Type de mesure"
            sx={{
              mb: 3,
              gap: 1,
              "& .MuiToggleButton-root": { border: 0, borderRadius: "12px !important", py: 1.25, bgcolor: "#f3f6f5" },
              "& .Mui-selected": { bgcolor: `${currentType.softColor} !important`, color: `${currentType.color} !important` },
            }}
          >
            {Object.entries(conversionTypes).map(([key, type]) => (
              <ToggleButton key={key} value={key}>
                <Box component="span" sx={{ fontSize: "1.2rem", mr: 1 }}>{type.icon}</Box>
                {type.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr auto 1fr" }, gap: 1.5, alignItems: "end" }}>
            <FormControl fullWidth>
              <InputLabel id="from-label">De</InputLabel>
              <Select labelId="from-label" label="De" value={from} onChange={(event) => setFrom(event.target.value)}>
                {currentType.units.map((unit) => <MenuItem key={unit.code} value={unit.code}>{unit.label} ({unit.symbol})</MenuItem>)}
              </Select>
            </FormControl>
            <Button onClick={swapUnits} variant="outlined" aria-label="Inverser les unités" sx={{ minWidth: { xs: "100%", sm: 48 }, height: 56, px: 1, fontSize: "1.25rem" }}>
              ⇄
            </Button>
            <FormControl fullWidth>
              <InputLabel id="to-label">Vers</InputLabel>
              <Select labelId="to-label" label="Vers" value={to} onChange={(event) => setTo(event.target.value)}>
                {currentType.units.map((unit) => <MenuItem key={unit.code} value={unit.code}>{unit.label} ({unit.symbol})</MenuItem>)}
              </Select>
            </FormControl>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} mt={2.5}>
            <TextField
              fullWidth
              label="Valeur à convertir"
              type="number"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && convert()}
              inputProps={{ step: "any" }}
              InputProps={{ endAdornment: <InputAdornment position="end">{sourceUnit.symbol}</InputAdornment> }}
            />
            <Button variant="contained" size="large" onClick={convert} disabled={loading} sx={{ minWidth: { sm: 150 }, height: 56 }}>
              {loading ? <CircularProgress size={24} color="inherit" /> : "Convertir"}
            </Button>
          </Stack>

          {error && <Alert severity="error" sx={{ mt: 2.5 }}>{error}</Alert>}

          {result !== null && !error && (
            <Box mt={3.5}>
              <Typography color="text.secondary" variant="body2">Résultat</Typography>
              <Stack direction="row" alignItems="baseline" flexWrap="wrap" spacing={1} mt={0.5}>
                <Typography variant="h2" sx={{ fontSize: { xs: "2rem", sm: "2.8rem" }, color: currentType.color }}>
                  {formatNumber(result)}
                </Typography>
                <Typography variant="h6" color="text.secondary">{targetUnit.symbol}</Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" mt={0.5}>
                {formatNumber(Number(value))} {sourceUnit.symbol} = {formatNumber(result)} {targetUnit.symbol}
              </Typography>
              <MeasureGraphic sourceValue={value} result={result} sourceUnit={sourceUnit} targetUnit={targetUnit} category={category} />
            </Box>
          )}
        </Paper>

        <Typography align="center" color="text.secondary" variant="caption" component="p" mt={2.5}>
          Les gallons affichés sont des gallons américains (US).
        </Typography>
      </Container>
    </Box>
  );
}
