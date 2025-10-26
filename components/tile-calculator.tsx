"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Calculator, RotateCcw, Languages } from "lucide-react"

type Language = "bg" | "en" | "de"

const translations = {
  bg: {
    title: "Калкулатор за плочки за баня",
    subtitle: "Изчислете точния брой плочки, необходими за вашия ремонт на баня",
    enterMeasurements: "Въведете размери",
    allMeasurements: "Всички размери трябва да бъдат в сантиметри (см)",
    floorDimensions: "Размери на пода",
    length: "Дължина (см)",
    width: "Ширина (см)",
    wallDimensions: "Размери на стените",
    leftWall: "Лява стена",
    rightWall: "Дясна стена",
    frontWall: "Предна стена",
    backWall: "Задна стена",
    height: "Височина (см)",
    doorDimensions: "Размери на вратата",
    reserve: "Резерв",
    reservePercentage: "Процент резерв (%)",
    tileSizes: "Размери на плочките",
    floorTiles: "Подови плочки",
    wallTiles: "Стенни плочки",
    calculate: "Изчисли",
    reset: "Нулирай",
    floorTilesTitle: "Подови плочки",
    floorTilesDesc: "Изчислени изисквания за подови плочки",
    wallTilesTitle: "Стенни плочки",
    wallTilesDesc: "Изчислени изисквания за стенни плочки (вратата е извадена)",
    totalFloorArea: "Обща площ на пода",
    totalWallArea: "Обща площ на стените",
    tilesNeeded: "Необходими плочки (с резерв)",
    tiles: "плочки",
    enterAndCalculate: "Въведете размери и кликнете Изчисли",
  },
  en: {
    title: "Bathroom Tile Calculator",
    subtitle: "Calculate the exact number of tiles needed for your bathroom renovation",
    enterMeasurements: "Enter Measurements",
    allMeasurements: "All measurements should be in centimeters (cm)",
    floorDimensions: "Floor Dimensions",
    length: "Length (cm)",
    width: "Width (cm)",
    wallDimensions: "Wall Dimensions",
    leftWall: "Left Wall",
    rightWall: "Right Wall",
    frontWall: "Front Wall",
    backWall: "Back Wall",
    height: "Height (cm)",
    doorDimensions: "Door Dimensions",
    reserve: "Reserve",
    reservePercentage: "Reserve Percentage (%)",
    tileSizes: "Tile Sizes",
    floorTiles: "Floor Tiles",
    wallTiles: "Wall Tiles",
    calculate: "Calculate",
    reset: "Reset",
    floorTilesTitle: "Floor Tiles",
    floorTilesDesc: "Calculated requirements for floor tiling",
    wallTilesTitle: "Wall Tiles",
    wallTilesDesc: "Calculated requirements for wall tiling (door subtracted)",
    totalFloorArea: "Total Floor Area",
    totalWallArea: "Total Wall Area",
    tilesNeeded: "Tiles Needed (with reserve)",
    tiles: "tiles",
    enterAndCalculate: "Enter measurements and click Calculate",
  },
  de: {
    title: "Badezimmerfliesen-Rechner",
    subtitle: "Berechnen Sie die genaue Anzahl der Fliesen für Ihre Badezimmerrenovierung",
    enterMeasurements: "Maße eingeben",
    allMeasurements: "Alle Maße sollten in Zentimetern (cm) angegeben werden",
    floorDimensions: "Bodenabmessungen",
    length: "Länge (cm)",
    width: "Breite (cm)",
    wallDimensions: "Wandabmessungen",
    leftWall: "Linke Wand",
    rightWall: "Rechte Wand",
    frontWall: "Vordere Wand",
    backWall: "Hintere Wand",
    height: "Höhe (cm)",
    doorDimensions: "Türabmessungen",
    reserve: "Reserve",
    reservePercentage: "Reserveprozentsatz (%)",
    tileSizes: "Fliesengrößen",
    floorTiles: "Bodenfliesen",
    wallTiles: "Wandfliesen",
    calculate: "Berechnen",
    reset: "Zurücksetzen",
    floorTilesTitle: "Bodenfliesen",
    floorTilesDesc: "Berechnete Anforderungen für Bodenfliesen",
    wallTilesTitle: "Wandfliesen",
    wallTilesDesc: "Berechnete Anforderungen für Wandfliesen (Tür abgezogen)",
    totalFloorArea: "Gesamte Bodenfläche",
    totalWallArea: "Gesamte Wandfläche",
    tilesNeeded: "Benötigte Fliesen (mit Reserve)",
    tiles: "Fliesen",
    enterAndCalculate: "Geben Sie Maße ein und klicken Sie auf Berechnen",
  },
}

interface FormData {
  floorLength: string
  floorWidth: string
  leftWallHeight: string
  leftWallWidth: string
  rightWallHeight: string
  rightWallWidth: string
  frontWallHeight: string
  frontWallWidth: string
  backWallHeight: string
  backWallWidth: string
  doorWidth: string
  doorHeight: string
  reservePercentage: string
  floorTileLength: string
  floorTileWidth: string
  wallTileLength: string
  wallTileWidth: string
}

interface Results {
  floorArea: number
  floorTilesNeeded: number
  wallArea: number
  wallTilesNeeded: number
}

export default function TileCalculator() {
  const [language, setLanguage] = useState<Language>("bg")
  const t = translations[language]

  const [formData, setFormData] = useState<FormData>({
    floorLength: "",
    floorWidth: "",
    leftWallHeight: "",
    leftWallWidth: "",
    rightWallHeight: "",
    rightWallWidth: "",
    frontWallHeight: "",
    frontWallWidth: "",
    backWallHeight: "",
    backWallWidth: "",
    doorWidth: "",
    doorHeight: "",
    reservePercentage: "10",
    floorTileLength: "",
    floorTileWidth: "",
    wallTileLength: "",
    wallTileWidth: "",
  })

  const [results, setResults] = useState<Results | null>(null)

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const calculateTiles = (e: React.FormEvent) => {
    e.preventDefault()

    // Convert cm to m² for area calculations
    const floorArea = (Number.parseFloat(formData.floorLength) * Number.parseFloat(formData.floorWidth)) / 10000

    const leftWallArea =
      (Number.parseFloat(formData.leftWallHeight) * Number.parseFloat(formData.leftWallWidth)) / 10000
    const rightWallArea =
      (Number.parseFloat(formData.rightWallHeight) * Number.parseFloat(formData.rightWallWidth)) / 10000
    const frontWallArea =
      (Number.parseFloat(formData.frontWallHeight) * Number.parseFloat(formData.frontWallWidth)) / 10000
    const backWallArea =
      (Number.parseFloat(formData.backWallHeight) * Number.parseFloat(formData.backWallWidth)) / 10000

    // Subtract door area from front wall
    const doorArea = (Number.parseFloat(formData.doorWidth) * Number.parseFloat(formData.doorHeight)) / 10000
    const totalWallArea = leftWallArea + rightWallArea + (frontWallArea - doorArea) + backWallArea

    // Calculate tile areas in m²
    const floorTileArea =
      (Number.parseFloat(formData.floorTileLength) * Number.parseFloat(formData.floorTileWidth)) / 10000
    const wallTileArea =
      (Number.parseFloat(formData.wallTileLength) * Number.parseFloat(formData.wallTileWidth)) / 10000

    // Calculate number of tiles needed
    const reserveMultiplier = 1 + Number.parseFloat(formData.reservePercentage) / 100
    const floorTilesNeeded = Math.ceil((floorArea / floorTileArea) * reserveMultiplier)
    const wallTilesNeeded = Math.ceil((totalWallArea / wallTileArea) * reserveMultiplier)

    setResults({
      floorArea: Number.parseFloat(floorArea.toFixed(2)),
      floorTilesNeeded,
      wallArea: Number.parseFloat(totalWallArea.toFixed(2)),
      wallTilesNeeded,
    })
  }

  const resetForm = () => {
    setFormData({
      floorLength: "",
      floorWidth: "",
      leftWallHeight: "",
      leftWallWidth: "",
      rightWallHeight: "",
      rightWallWidth: "",
      frontWallHeight: "",
      frontWallWidth: "",
      backWallHeight: "",
      backWallWidth: "",
      doorWidth: "",
      doorHeight: "",
      reservePercentage: "10",
      floorTileLength: "",
      floorTileWidth: "",
      wallTileLength: "",
      wallTileWidth: "",
    })
    setResults(null)
  }

  return (
    <div className="container mx-auto px-4 py-8 lg:py-12">
      <div className="mb-6 flex justify-end">
        <div className="flex items-center gap-2 rounded-lg bg-card p-2 shadow-md">
          <Languages className="h-4 w-4 text-muted-foreground" />
          <Button
            variant={language === "bg" ? "default" : "ghost"}
            size="sm"
            onClick={() => setLanguage("bg")}
            className="h-8 px-3"
          >
            BG
          </Button>
          <Button
            variant={language === "en" ? "default" : "ghost"}
            size="sm"
            onClick={() => setLanguage("en")}
            className="h-8 px-3"
          >
            EN
          </Button>
          <Button
            variant={language === "de" ? "default" : "ghost"}
            size="sm"
            onClick={() => setLanguage("de")}
            className="h-8 px-3"
          >
            DE
          </Button>
        </div>
      </div>

      <div className="mb-8 text-center">
        <h1 className="mb-2 text-balance text-4xl font-bold tracking-tight text-foreground lg:text-5xl">{t.title}</h1>
        <p className="text-pretty text-lg text-muted-foreground">{t.subtitle}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form Section */}
        <Card className="shadow-lg transition-shadow hover:shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Calculator className="h-5 w-5" />
              {t.enterMeasurements}
            </CardTitle>
            <CardDescription>{t.allMeasurements}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={calculateTiles} className="space-y-6">
              {/* Floor Dimensions */}
              <div className="space-y-4">
                <h3 className="font-semibold text-card-foreground">{t.floorDimensions}</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="floorLength">{t.length}</Label>
                    <Input
                      id="floorLength"
                      type="number"
                      step="0.01"
                      required
                      value={formData.floorLength}
                      onChange={(e) => handleInputChange("floorLength", e.target.value)}
                      placeholder="200"
                      className="bg-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="floorWidth">{t.width}</Label>
                    <Input
                      id="floorWidth"
                      type="number"
                      step="0.01"
                      required
                      value={formData.floorWidth}
                      onChange={(e) => handleInputChange("floorWidth", e.target.value)}
                      placeholder="150"
                      className="bg-input"
                    />
                  </div>
                </div>
              </div>

              {/* Wall Dimensions */}
              <div className="space-y-4">
                <h3 className="font-semibold text-card-foreground">{t.wallDimensions}</h3>

                {/* Left Wall */}
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">{t.leftWall}</Label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="leftWallHeight">{t.height}</Label>
                      <Input
                        id="leftWallHeight"
                        type="number"
                        step="0.01"
                        required
                        value={formData.leftWallHeight}
                        onChange={(e) => handleInputChange("leftWallHeight", e.target.value)}
                        placeholder="250"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="leftWallWidth">{t.width}</Label>
                      <Input
                        id="leftWallWidth"
                        type="number"
                        step="0.01"
                        required
                        value={formData.leftWallWidth}
                        onChange={(e) => handleInputChange("leftWallWidth", e.target.value)}
                        placeholder="200"
                        className="bg-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Wall */}
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">{t.rightWall}</Label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="rightWallHeight">{t.height}</Label>
                      <Input
                        id="rightWallHeight"
                        type="number"
                        step="0.01"
                        required
                        value={formData.rightWallHeight}
                        onChange={(e) => handleInputChange("rightWallHeight", e.target.value)}
                        placeholder="250"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="rightWallWidth">{t.width}</Label>
                      <Input
                        id="rightWallWidth"
                        type="number"
                        step="0.01"
                        required
                        value={formData.rightWallWidth}
                        onChange={(e) => handleInputChange("rightWallWidth", e.target.value)}
                        placeholder="200"
                        className="bg-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Front Wall */}
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">{t.frontWall}</Label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="frontWallHeight">{t.height}</Label>
                      <Input
                        id="frontWallHeight"
                        type="number"
                        step="0.01"
                        required
                        value={formData.frontWallHeight}
                        onChange={(e) => handleInputChange("frontWallHeight", e.target.value)}
                        placeholder="250"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="frontWallWidth">{t.width}</Label>
                      <Input
                        id="frontWallWidth"
                        type="number"
                        step="0.01"
                        required
                        value={formData.frontWallWidth}
                        onChange={(e) => handleInputChange("frontWallWidth", e.target.value)}
                        placeholder="150"
                        className="bg-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Back Wall */}
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">{t.backWall}</Label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="backWallHeight">{t.height}</Label>
                      <Input
                        id="backWallHeight"
                        type="number"
                        step="0.01"
                        required
                        value={formData.backWallHeight}
                        onChange={(e) => handleInputChange("backWallHeight", e.target.value)}
                        placeholder="250"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="backWallWidth">{t.width}</Label>
                      <Input
                        id="backWallWidth"
                        type="number"
                        step="0.01"
                        required
                        value={formData.backWallWidth}
                        onChange={(e) => handleInputChange("backWallWidth", e.target.value)}
                        placeholder="150"
                        className="bg-input"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Door Dimensions */}
              <div className="space-y-4">
                <h3 className="font-semibold text-card-foreground">{t.doorDimensions}</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="doorWidth">{t.width}</Label>
                    <Input
                      id="doorWidth"
                      type="number"
                      step="0.01"
                      required
                      value={formData.doorWidth}
                      onChange={(e) => handleInputChange("doorWidth", e.target.value)}
                      placeholder="80"
                      className="bg-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="doorHeight">{t.height}</Label>
                    <Input
                      id="doorHeight"
                      type="number"
                      step="0.01"
                      required
                      value={formData.doorHeight}
                      onChange={(e) => handleInputChange("doorHeight", e.target.value)}
                      placeholder="200"
                      className="bg-input"
                    />
                  </div>
                </div>
              </div>

              {/* Reserve Percentage */}
              <div className="space-y-4">
                <h3 className="font-semibold text-card-foreground">{t.reserve}</h3>
                <div className="space-y-2">
                  <Label htmlFor="reservePercentage">{t.reservePercentage}</Label>
                  <Input
                    id="reservePercentage"
                    type="number"
                    step="0.1"
                    required
                    value={formData.reservePercentage}
                    onChange={(e) => handleInputChange("reservePercentage", e.target.value)}
                    placeholder="10"
                    className="bg-input"
                  />
                </div>
              </div>

              {/* Tile Sizes */}
              <div className="space-y-4">
                <h3 className="font-semibold text-card-foreground">{t.tileSizes}</h3>

                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">{t.floorTiles}</Label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="floorTileLength">{t.length}</Label>
                      <Input
                        id="floorTileLength"
                        type="number"
                        step="0.01"
                        required
                        value={formData.floorTileLength}
                        onChange={(e) => handleInputChange("floorTileLength", e.target.value)}
                        placeholder="30"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="floorTileWidth">{t.width}</Label>
                      <Input
                        id="floorTileWidth"
                        type="number"
                        step="0.01"
                        required
                        value={formData.floorTileWidth}
                        onChange={(e) => handleInputChange("floorTileWidth", e.target.value)}
                        placeholder="30"
                        className="bg-input"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">{t.wallTiles}</Label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="wallTileLength">{t.length}</Label>
                      <Input
                        id="wallTileLength"
                        type="number"
                        step="0.01"
                        required
                        value={formData.wallTileLength}
                        onChange={(e) => handleInputChange("wallTileLength", e.target.value)}
                        placeholder="20"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="wallTileWidth">{t.width}</Label>
                      <Input
                        id="wallTileWidth"
                        type="number"
                        step="0.01"
                        required
                        value={formData.wallTileWidth}
                        onChange={(e) => handleInputChange("wallTileWidth", e.target.value)}
                        placeholder="30"
                        className="bg-input"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="submit"
                  className="flex-1 bg-primary text-primary-foreground transition-colors hover:bg-[#2563EB]"
                >
                  <Calculator className="mr-2 h-4 w-4" />
                  {t.calculate}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  className="transition-colors hover:bg-secondary bg-transparent"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  {t.reset}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="shadow-lg transition-shadow hover:shadow-xl">
            <CardHeader>
              <CardTitle className="text-card-foreground">{t.floorTilesTitle}</CardTitle>
              <CardDescription>{t.floorTilesDesc}</CardDescription>
            </CardHeader>
            <CardContent>
              {results ? (
                <div className="animate-fade-in space-y-4">
                  <div className="rounded-lg bg-secondary p-4 shadow-md">
                    <p className="text-sm text-secondary-foreground/70">{t.totalFloorArea}</p>
                    <p className="text-3xl font-bold text-secondary-foreground">
                      {results.floorArea} <span className="text-xl">m²</span>
                    </p>
                  </div>
                  <div className="rounded-lg bg-primary p-4 shadow-md">
                    <p className="text-sm text-primary-foreground/80">{t.tilesNeeded}</p>
                    <p className="text-3xl font-bold text-primary-foreground">
                      {results.floorTilesNeeded} <span className="text-xl">{t.tiles}</span>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex h-32 items-center justify-center rounded-lg border-2 border-dashed border-border">
                  <p className="text-sm text-muted-foreground">{t.enterAndCalculate}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-lg transition-shadow hover:shadow-xl">
            <CardHeader>
              <CardTitle className="text-card-foreground">{t.wallTilesTitle}</CardTitle>
              <CardDescription>{t.wallTilesDesc}</CardDescription>
            </CardHeader>
            <CardContent>
              {results ? (
                <div className="animate-fade-in space-y-4">
                  <div className="rounded-lg bg-secondary p-4 shadow-md">
                    <p className="text-sm text-secondary-foreground/70">{t.totalWallArea}</p>
                    <p className="text-3xl font-bold text-secondary-foreground">
                      {results.wallArea} <span className="text-xl">m²</span>
                    </p>
                  </div>
                  <div className="rounded-lg bg-primary p-4 shadow-md">
                    <p className="text-sm text-primary-foreground/80">{t.tilesNeeded}</p>
                    <p className="text-3xl font-bold text-primary-foreground">
                      {results.wallTilesNeeded} <span className="text-xl">{t.tiles}</span>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex h-32 items-center justify-center rounded-lg border-2 border-dashed border-border">
                  <p className="text-sm text-muted-foreground">{t.enterAndCalculate}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
