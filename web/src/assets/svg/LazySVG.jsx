import { useState, useEffect } from 'react'

const LazySVG = ({ src, className = '', style = {}, ...rest }) => {
  const [svgContent, setSvgContent] = useState(null)

  useEffect(() => {
    const fetchSVG = async () => {
      try {
        const response = await fetch(src, { cache: 'force-cache' })

        // const response = await fetch(src)

        if (!response.ok) throw new Error('Failed to load SVG')
        const contentType = response.headers.get('Content-Type')

        if (!contentType || !contentType.includes('image/svg+xml')) {
          throw new Error('Invalid Content-Type, not an SVG')
        }

        const svgData = await response.text()

        setSvgContent(svgData)
      } catch (error) {
        console.error('Error loading SVG:', error)
      }
    }

    fetchSVG()
  }, [src])

  return (
    <div
      className={className}
      style={style}
      {...rest}
      dangerouslySetInnerHTML={svgContent ? { __html: svgContent } : undefined}
    />
  )
}

export default LazySVG
