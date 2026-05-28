type Props = {
  node: cc.Node
  props: any
  delay: number
}

const tweenPromise = ({node, props, delay}: Props) => {
  return new Promise((resolve) => {
    cc.tween(node)
      .to(delay, props, {easing: 'quartOut'})
      .call(resolve)
      .start()
    ;
  });
};

export default tweenPromise;
