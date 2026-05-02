const buttonNets = [
  { ref: "SW_LEFT", label: "LEFT", xiaoPin: 1, x: -27, y: -2 },
  { ref: "SW_RIGHT", label: "RIGHT", xiaoPin: 2, x: -16, y: -2 },
  { ref: "SW_DOWN", label: "DOWN", xiaoPin: 3, x: -21.5, y: -13 },
  { ref: "SW_ROT", label: "ROT", xiaoPin: 4, x: 17, y: -5 },
  { ref: "SW_DROP", label: "DROP", xiaoPin: 7, x: 28, y: -5 },
] as const

export default () => (
  <board
    title="RP2040 XIAO Tetris Controller"
    width="68mm"
    height="52mm"
    layers={2}
    borderRadius="1.2mm"
    minTraceWidth="0.25mm"
    minViaPadDiameter={2.5}
    minViaHoleDiameter={1}
    autorouterEffortLevel="10x"
    pcbStyle={{
      viaPadDiameter: 2.5,
      viaHoleDiameter: 1,
      silkscreenFontSize: 0.8,
    }}
  >
    <pinheader
      name="J_XIAO_L"
      pinCount={7}
      footprint="pinrow7_rows1_p2.54mm_id1mm_od1.7mm_female"
      gender="female"
      pitch="2.54mm"
      pcbX={-7.62}
      pcbY={-15.5}
      pcbRotation={90}
      holeDiameter="1mm"
      platedDiameter="1.7mm"
      showSilkscreenPinLabels
      pcbPinLabels={{
        pin1: "D0",
        pin2: "D1",
        pin3: "D2",
        pin4: "D3",
        pin5: "SDA",
        pin6: "SCL",
        pin7: "D6",
      }}
      schX={-8}
      schY={3}
    />
    <pinheader
      name="J_XIAO_R"
      pinCount={7}
      footprint="pinrow7_rows1_p2.54mm_id1mm_od1.7mm_female"
      gender="female"
      pitch="2.54mm"
      pcbX={7.62}
      pcbY={-15.5}
      pcbRotation={90}
      holeDiameter="1mm"
      platedDiameter="1.7mm"
      showSilkscreenPinLabels
      pcbPinLabels={{
        pin1: "D7",
        pin2: "D8",
        pin3: "D9",
        pin4: "D10",
        pin5: "3V3",
        pin6: "GND",
        pin7: "5V",
      }}
      schX={8}
      schY={3}
    />

    <pinheader
      name="J_OLED"
      pinCount={4}
      footprint="pinrow4_rows1_p2.54mm_id1mm_od1.7mm_female"
      gender="female"
      pitch="2.54mm"
      pcbX={0}
      pcbY={24}
      pcbRotation={0}
      holeDiameter="1mm"
      platedDiameter="1.7mm"
      showSilkscreenPinLabels
      pcbPinLabels={{
        pin1: "GND",
        pin2: "3V3",
        pin3: "SCL",
        pin4: "SDA",
      }}
      schX={20}
      schY={4}
    />

    {buttonNets.map(({ ref, label, x, y }) => (
      <chip
        key={ref}
        name={ref}
        footprint="dip4_w6mm_p4.5mm_id1mm_od1.7mm"
        pcbX={x}
        pcbY={y}
        schX={x / 4}
        schY={-6 + y / 8}
        pinLabels={{
          pin1: `${label}_A`,
          pin2: `${label}_A`,
          pin3: "GND",
          pin4: "GND",
        }}
        pcbPinLabels={{
          pin1: label,
          pin2: label,
          pin3: "GND",
          pin4: "GND",
        }}
      />
    ))}

    <trace from=".J_XIAO_R > .pin5" to=".J_OLED > .pin2" />
    <trace from=".J_XIAO_R > .pin6" to=".J_OLED > .pin1" />
    <trace from=".J_XIAO_L > .pin5" to=".J_OLED > .pin4" />
    <trace from=".J_XIAO_L > .pin6" to=".J_OLED > .pin3" />

    {buttonNets.map(({ ref, xiaoPin }) => (
      <trace key={`${ref}_sig_a`} from={`.J_XIAO_L > .pin${xiaoPin}`} to={`.${ref} > .pin1`} />
    ))}
    {buttonNets.map(({ ref }) => (
      <trace key={`${ref}_sig_b`} from={`.${ref} > .pin1`} to={`.${ref} > .pin2`} />
    ))}
    {buttonNets.map(({ ref }) => (
      <trace key={`${ref}_gnd_a`} from=".J_XIAO_R > .pin6" to={`.${ref} > .pin3`} />
    ))}
    {buttonNets.map(({ ref }) => (
      <trace key={`${ref}_gnd_b`} from={`.${ref} > .pin3`} to={`.${ref} > .pin4`} />
    ))}
    <silkscreentext text="XIAO RP2040 TETRIS" pcbX={0} pcbY={19.2} fontSize={1.1} />
    <silkscreentext text="OLED: GND 3V3 SCL SDA" pcbX={0} pcbY={21} fontSize={0.65} />
    <silkscreentext text="USB" pcbX={0} pcbY={-25} fontSize={0.9} />
    <silkscreentext text="BUTTONS USE RP2040 INTERNAL PULLUPS" pcbX={0} pcbY={-23.4} fontSize={0.55} />
    <silkscreentext text="LEFT" pcbX={-27} pcbY={3.1} fontSize={0.7} />
    <silkscreentext text="RIGHT" pcbX={-16} pcbY={3.1} fontSize={0.7} />
    <silkscreentext text="DOWN" pcbX={-21.5} pcbY={-7.9} fontSize={0.7} />
    <silkscreentext text="ROT" pcbX={17} pcbY={0.1} fontSize={0.7} />
    <silkscreentext text="DROP" pcbX={28} pcbY={0.1} fontSize={0.7} />
  </board>
)
