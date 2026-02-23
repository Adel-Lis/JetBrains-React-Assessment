function VideoComponent({ url }) {
    return (
        <div
            style={{
                position: "relative",
                width: "100%",
                paddingBottom: "56.25%",
            }}
        >
            <iframe
                src={url}
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    border: "none",
                    display: "block",
                }}
            />
        </div>
    );
}

export default VideoComponent;
