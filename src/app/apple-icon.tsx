import { ImageResponse } from 'next/og'

export const size = {
    width: 180,
    height: 180,
}
export const contentType = 'image/png'

export default function Icon() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: 'linear-gradient(to bottom right, #FF8A8A, #E67777)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    borderRadius: 40,
                    fontSize: 88,
                    fontWeight: 900,
                    boxShadow: '0 10px 30px rgba(255, 138, 138, 0.3)',
                }}
            >
                혜
            </div>
        ),
        {
            ...size,
        }
    )
}
