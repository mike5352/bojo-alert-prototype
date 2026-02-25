import { ImageResponse } from 'next/og'

// Icon generation metadata
export const size = {
    width: 32,
    height: 32,
}
export const contentType = 'image/png'

// Icon generation
export default function Icon() {
    return new ImageResponse(
        (
            // ImageResponse JSX element
            <div
                style={{
                    fontSize: 24,
                    background: '#FF8A8A',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    borderRadius: '25%', // Rounded UI style
                    fontWeight: 800,
                }}
            >
                혜
            </div>
        ),
        // ImageResponse options
        {
            // For convenience, we can re-use the exported icons size metadata
            // config to also set the ImageResponse's width and height.
            ...size,
        }
    )
}
