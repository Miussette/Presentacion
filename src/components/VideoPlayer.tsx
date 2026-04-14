type Props = {
    src: string;
};

export default function VideoPlayer({ src }: Props) {
    return (
        <video
            src={src}
            autoPlay
            controls
            style={{ width: "100%", borderRadius: "10px" }}
        />
    );
}