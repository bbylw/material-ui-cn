import * as React from 'react'
import { createTheme, ThemeProvider, unstable_enhanceDensity, useColorScheme } from '@mui/material/styles'
import type { DensityScaleOverrides } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Chip from '@mui/material/Chip'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Autocomplete from '@mui/material/Autocomplete'
import Link from '@mui/material/Link'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import TuneIcon from '@mui/icons-material/Tune'
import ListAltIcon from '@mui/icons-material/ListAlt'
import CenterFocusStrongIcon from '@mui/icons-material/CenterFocusStrong'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import { motion } from 'framer-motion'
import { SectionHead } from './Intro'
import CodeBlock from '../components/CodeBlock'

type DensityLevel = 'low' | 'medium' | 'high'

const densityOverridesMap: Record<DensityLevel, DensityScaleOverrides | undefined> = {
  low: {
    touchTarget: 44,
    iconSize: 22,
    spacing: { small: 14, medium: 20 },
  },
  medium: undefined,
  high: {
    touchTarget: 28,
    iconSize: 16,
    spacing: { xxSmall: 2, xSmall: 4, small: 8, medium: 12, large: 16 },
  },
}

const featureOptions = [
  { id: 'density', label: 'unstable_enhanceDensity (v9.6)' },
  { id: 'focus', label: 'focusVisible.insetOverrides (v9.6)' },
  { id: 'mcp', label: 'MUI MCP Server (@mui/mcp)' },
  { id: 'uz', label: 'Uzbek uz-UZ Locale (v9.6)' },
] as const

type FeatureId = (typeof featureOptions)[number]['id']

export default function WhatsNew() {
  const { mode, systemMode } = useColorScheme()
  const isDark = mode === 'dark' || (mode === 'system' && systemMode === 'dark')
  const [density, setDensity] = React.useState<DensityLevel>('medium')
  const [selectedId, setSelectedId] = React.useState<FeatureId | null>('density')

  const densityTheme = React.useMemo(() => {
    const base = createTheme({
      palette: isDark
        ? {
            mode: 'dark',
            primary: { main: '#F0EDE6', contrastText: '#0F1110' },
            secondary: { main: '#E8A082' },
            background: { default: '#0F1110', paper: '#1B1E1C' },
            divider: '#2A2E2B',
            text: { primary: '#F0EDE6', secondary: '#9CA3A0' },
          }
        : {
            mode: 'light',
            primary: { main: '#141413', contrastText: '#FFFBF5' },
            secondary: { main: '#D97757' },
            background: { default: '#FFFBF5', paper: '#FFFFFF' },
            divider: '#E8E6DC',
            text: { primary: '#141413', secondary: '#6B6B63' },
          },
      shape: { borderRadius: 12 },
    })
    return unstable_enhanceDensity(base, densityOverridesMap[density])
  }, [isDark, density])

  const scale = densityTheme.unstable_densityScale

  return (
    <Box
      id="whats-new"
      sx={{
        bgcolor: 'background.default',
        borderTop: '1px solid',
        borderColor: 'divider',
        position: 'relative',
      }}
    >
      <Container sx={{ maxWidth: 1400, py: { xs: 7, md: 10 } }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 2, mb: 4 }}>
          <SectionHead
            overline="02 — 上游同步 · v9.5 – v9.6"
            title="上游新特性与能力演进"
            caption="紧跟 mui/material-ui v9.5.0 与 v9.6.0 上游发布：主题密度增强、Autocomplete 值映射、WCAG 2.2 焦点环与 AI/MCP 文档生态。"
          />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4, fontFamily: '"JetBrains Mono", monospace', fontSize: 11, color: 'text.secondary' }}>
            <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#22C55E', animation: 'pulse 2s infinite' }} /> SYNCED TO v9.6.0
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 2 }}>
          {/* Card 1: unstable_enhanceDensity (v9.6.0) */}
          <Paper
            component={motion.div}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            variant="outlined"
            sx={{
              gridColumn: { xs: 'span 12', lg: 'span 7' },
              p: { xs: 2.5, md: 3 },
              borderRadius: '20px',
              bgcolor: 'background.paper',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                <Box sx={{ width: 32, height: 32, borderRadius: '10px', bgcolor: 'secondary.main', color: '#fff', display: 'grid', placeItems: 'center' }}>
                  <TuneIcon sx={{ fontSize: 18 }} />
                </Box>
                <Box>
                  <Typography sx={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: 16 }}>
                    unstable_enhanceDensity 主题密度增强
                  </Typography>
                  <Typography sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: 'text.secondary' }}>
                    v9.6.0 · EXPERIMENTAL API
                  </Typography>
                </Box>
              </Box>
              <ToggleButtonGroup
                size="small"
                exclusive
                value={density}
                onChange={(_, v) => v && setDensity(v)}
                sx={{
                  bgcolor: 'background.default',
                  borderRadius: 999,
                  p: 0.35,
                  border: '1px solid',
                  borderColor: 'divider',
                  '& .MuiToggleButton-root': { border: 'none', borderRadius: 999, px: 1.25, py: 0.35, fontSize: 11, fontWeight: 700, textTransform: 'none' },
                  '& .Mui-selected': { bgcolor: 'primary.main', color: 'primary.contrastText' },
                }}
              >
                <ToggleButton value="low">舒适 (Low)</ToggleButton>
                <ToggleButton value="medium">默认 (Medium)</ToggleButton>
                <ToggleButton value="high">紧凑 (High)</ToggleButton>
              </ToggleButtonGroup>
            </Box>

            <Typography sx={{ fontSize: 13.5, color: 'text.secondary', lineHeight: 1.7 }}>
              通过一套统一的 <Box component="code" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>touchTarget</Box>、
              <Box component="code" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>iconSize</Box> 与 7 级间距阶梯统一调控所有组件密度。
            </Typography>

            {/* Live nested ThemeProvider preview */}
            <Box
              sx={{
                p: 2.5,
                borderRadius: '16px',
                bgcolor: 'background.default',
                border: '1px dashed',
                borderColor: 'divider',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 1.5,
              }}
            >
              <ThemeProvider theme={densityTheme}>
                <Button variant="contained" sx={{ bgcolor: 'secondary.main', color: '#fff', '&:hover': { bgcolor: '#C86A4A' } }}>
                  提交
                </Button>
                <TextField size="small" label="密度感知输入" defaultValue="v9.6.0" sx={{ width: 170 }} />
                <Chip label="密度标签" variant="outlined" />
              </ThemeProvider>
            </Box>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1.5 }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, fontFamily: '"JetBrains Mono", monospace', fontSize: 11, color: 'text.secondary' }}>
                <Box sx={{ px: 1, py: 0.35, borderRadius: '8px', bgcolor: 'background.default', border: '1px solid', borderColor: 'divider' }}>
                  touchTarget: {scale.touchTarget}px
                </Box>
                <Box sx={{ px: 1, py: 0.35, borderRadius: '8px', bgcolor: 'background.default', border: '1px solid', borderColor: 'divider' }}>
                  iconSize: {scale.iconSize}px
                </Box>
                <Box sx={{ px: 1, py: 0.35, borderRadius: '8px', bgcolor: 'background.default', border: '1px solid', borderColor: 'divider' }}>
                  spacing.medium: {scale.spacing.medium}px
                </Box>
              </Box>
              <Link
                href="https://mui.com/material-ui/experimental-api/enhance-density/"
                target="_blank"
                rel="noopener"
                underline="none"
                sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontSize: 12, fontWeight: 700, color: 'secondary.main' }}
              >
                文档详情 <ArrowOutwardIcon sx={{ fontSize: 14 }} />
              </Link>
            </Box>
          </Paper>

          {/* Card 2: Autocomplete getOptionValue (v9.5.0) */}
          <Paper
            component={motion.div}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            variant="outlined"
            sx={{
              gridColumn: { xs: 'span 12', lg: 'span 5' },
              p: { xs: 2.5, md: 3 },
              borderRadius: '20px',
              bgcolor: 'background.paper',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Box sx={{ width: 32, height: 32, borderRadius: '10px', bgcolor: 'primary.main', color: 'primary.contrastText', display: 'grid', placeItems: 'center' }}>
                <ListAltIcon sx={{ fontSize: 18 }} />
              </Box>
              <Box>
                <Typography sx={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: 16 }}>
                  Autocomplete getOptionValue
                </Typography>
                <Typography sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: 'text.secondary' }}>
                  v9.5.0 · PRIMITIVE VALUE MAPPING
                </Typography>
              </Box>
            </Box>

            <Typography sx={{ fontSize: 13.5, color: 'text.secondary', lineHeight: 1.7 }}>
              选项为对象数组时，通过 <Box component="code" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>getOptionValue</Box> 直接绑定原始 ID，无需手动 <Box component="code" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>.find()</Box> 转换。
            </Typography>

            <Autocomplete
              options={featureOptions}
              getOptionValue={(opt) => opt.id}
              getOptionLabel={(opt) => opt.label}
              value={selectedId}
              onChange={(_, v) => setSelectedId(v)}
              renderInput={(params) => <TextField {...params} size="small" label="选择特性" />}
            />

            <Box
              sx={{
                mt: 'auto',
                p: 1.5,
                borderRadius: '12px',
                bgcolor: 'background.default',
                border: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
              }}
            >
              <Typography sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12, color: 'text.primary' }}>
                state value = {JSON.stringify(selectedId)}
              </Typography>
              <Link
                href="https://mui.com/material-ui/react-autocomplete/#object-options-with-primitive-values"
                target="_blank"
                rel="noopener"
                underline="none"
                sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontSize: 12, fontWeight: 700, color: 'secondary.main', flexShrink: 0 }}
              >
                文档 <ArrowOutwardIcon sx={{ fontSize: 14 }} />
              </Link>
            </Box>
          </Paper>

          {/* Card 3: focusVisible.insetOverrides & WCAG 2.2 (v9.6.0) */}
          <Paper
            component={motion.div}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            variant="outlined"
            sx={{
              gridColumn: { xs: 'span 12', md: 'span 6' },
              p: { xs: 2.5, md: 3 },
              borderRadius: '20px',
              bgcolor: 'background.paper',
              display: 'flex',
              flexDirection: 'column',
              gap: 1.5,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Box sx={{ width: 32, height: 32, borderRadius: '10px', bgcolor: 'primary.main', color: 'primary.contrastText', display: 'grid', placeItems: 'center' }}>
                <CenterFocusStrongIcon sx={{ fontSize: 18 }} />
              </Box>
              <Box>
                <Typography sx={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: 16 }}>
                  focusVisible.insetOverrides 与 WCAG 2.2
                </Typography>
                <Typography sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: 'text.secondary' }}>
                  v9.6.0 · KEYBOARD ACCESSIBILITY
                </Typography>
              </Box>
            </Box>

            <Typography sx={{ fontSize: 13.5, color: 'text.secondary', lineHeight: 1.7 }}>
              支持通过 <Box component="code" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>focusVisible.insetOverrides</Box> 与 <Box component="code" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>theme.applyFocusVisible</Box> 分别定制外轮廓与内嵌焦点环，并在输入框上默认渲染。按 <Box component="kbd" sx={{ px: 0.75, py: 0.15, borderRadius: '6px', border: '1px solid', borderColor: 'divider', fontFamily: '"JetBrains Mono", monospace', fontSize: 11 }}>Tab</Box> 即可在本站按钮与输入框体验。
            </Typography>

            <Typography sx={{ fontSize: 12.5, color: 'text.secondary', lineHeight: 1.65 }}>
              上游已为 Button、TextField、Checkbox、Switch、Accordion 等 13 个核心组件接入自动化 axe 测试与 WCAG 2.2 合规报告。
            </Typography>

            <Box sx={{ mt: 'auto', display: 'flex', flexWrap: 'wrap', gap: 2, pt: 0.5 }}>
              <Link href="https://mui.com/material-ui/customization/focus-visible/" target="_blank" rel="noopener" underline="none" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontSize: 12, fontWeight: 700, color: 'secondary.main' }}>
                Focus visible 指南 <ArrowOutwardIcon sx={{ fontSize: 14 }} />
              </Link>
              <Link href="https://mui.com/material-ui/getting-started/accessibility/" target="_blank" rel="noopener" underline="none" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontSize: 12, fontWeight: 700, color: 'text.primary' }}>
                WCAG 2.2 合规报告 <ArrowOutwardIcon sx={{ fontSize: 14 }} />
              </Link>
            </Box>
          </Paper>

          {/* Card 4: AI / MCP & Shipped Markdown Docs (v9.5.0+) */}
          <Paper
            component={motion.div}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            variant="outlined"
            sx={{
              gridColumn: { xs: 'span 12', md: 'span 6' },
              p: { xs: 2.5, md: 3 },
              borderRadius: '20px',
              bgcolor: 'background.paper',
              display: 'flex',
              flexDirection: 'column',
              gap: 1.5,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Box sx={{ width: 32, height: 32, borderRadius: '10px', bgcolor: 'secondary.main', color: '#fff', display: 'grid', placeItems: 'center' }}>
                <SmartToyIcon sx={{ fontSize: 18 }} />
              </Box>
              <Box>
                <Typography sx={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: 16 }}>
                  官方 MCP 与包内 Markdown 文档
                </Typography>
                <Typography sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10.5, color: 'text.secondary' }}>
                  v9.5.0+ · AI DEVELOPER EXPERIENCE
                </Typography>
              </Box>
            </Box>

            <Typography sx={{ fontSize: 13.5, color: 'text.secondary', lineHeight: 1.7 }}>
              自 <Box component="code" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>@mui/material@9.5.0</Box> 起，npm 包内直接附带官方 Markdown 文档（<Box component="code" sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>node_modules/@mui/material/docs/</Box>），并可通过官方 MCP Server 接入 Claude Code / Cursor / VS Code / Zed：
            </Typography>

            <CodeBlock code="npx -y @mui/mcp@latest" />

            <Box sx={{ mt: 'auto', pt: 0.5 }}>
              <Link href="https://mui.com/material-ui/getting-started/mcp/" target="_blank" rel="noopener" underline="none" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontSize: 12, fontWeight: 700, color: 'secondary.main' }}>
                MUI MCP 配置文档 <ArrowOutwardIcon sx={{ fontSize: 14 }} />
              </Link>
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  )
}
