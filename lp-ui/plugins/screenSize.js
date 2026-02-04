export default ({}, inject) => {
  const getScreenWidth = () => window.innerWidth;

  const onScreenWidthChange = (callback) => {
    const update = () => callback(window.innerWidth);

    update();
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('resize', update);
    };
  };

  inject('screenSize', { getScreenWidth, onScreenWidthChange });
};
