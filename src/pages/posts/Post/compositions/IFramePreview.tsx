const IFramePreview = (url: string) => {
  return (
    <iframe
      src={url}
      title={url}
      width="100%"
      height="400"
      style={{ border: 0, borderRadius: '8px' }}
      allowFullScreen
    />
  );
};

export default IFramePreview;
