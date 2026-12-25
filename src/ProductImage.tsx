import { useState } from 'react'

type Props = {
    src: string
    alt: string
}

export default function ProductImage({ src, alt }: Props) {
    const [failed, setFailed] = useState(false)

    if (failed) {
        return <span className="image no-image">Нет фото</span>
    }

    return <img className="image" src={src} alt={alt} onError={() => setFailed(true)} />
}