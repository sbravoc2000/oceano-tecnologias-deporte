// BaroForce LCM · PUL-2026-001 · firmware 0.1 (prototipo 16x16)
// Matriz Velostat 16x16 + 4 celdas de carga (HX711), salida serie
// Biblioteca: HX711 de bogde (gestor de bibliotecas de Arduino)
// Estado: punto de partida sin compilar ni probar en hardware.
#include "HX711.h"

const int ROW_S[4] = {16, 17, 18, 19}; // selección del 74HC4067 de filas (SIG a 3,3 V)
const int COL_S[4] = {25, 26, 27, 14}; // selección del 74HC4067 de columnas
const int COL_ADC  = 34;               // salida del mux de columnas -> ADC (10 kΩ a GND)
const int HX_DT[4]  = {32, 33, 13, 4};
const int HX_SCK[4] = {5, 23, 15, 2};  // un reloj por HX711 (no compartir SCK)

HX711 lc[4];
float lcScale[4] = {1, 1, 1, 1};       // ajustar con pesas conocidas (unidades -> N)

void sel(const int *p, int ch) {
  for (int b = 0; b < 4; b++) digitalWrite(p[b], (ch >> b) & 1);
}

void setup() {
  Serial.begin(921600);
  for (int b = 0; b < 4; b++) { pinMode(ROW_S[b], OUTPUT); pinMode(COL_S[b], OUTPUT); }
  analogReadResolution(12);
  for (int i = 0; i < 4; i++) {
    lc[i].begin(HX_DT[i], HX_SCK[i]);
    lc[i].set_scale(lcScale[i]);
    lc[i].tare();
  }
}

void loop() {
  uint32_t t = micros();
  Serial.print("P,"); Serial.print(t);          // fotograma de presión
  for (int r = 0; r < 16; r++) {
    sel(ROW_S, r);
    for (int c = 0; c < 16; c++) {
      sel(COL_S, c);
      delayMicroseconds(5);                      // asentar el mux
      Serial.print(','); Serial.print(analogRead(COL_ADC));
    }
  }
  Serial.println();
  if (lc[0].is_ready()) {                         // fotograma de fuerza (~80 Hz)
    Serial.print("F,"); Serial.print(t);
    for (int i = 0; i < 4; i++) { Serial.print(','); Serial.print(lc[i].get_units(1), 2); }
    Serial.println();
  }
}
