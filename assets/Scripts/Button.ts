const {ccclass, property} = cc._decorator;

@ccclass
export default class Button extends cc.Component {
  @property
  label: string = '';

  onLoad() {
    const labelNode = this.node.getChildByName('Label');
    const label = labelNode.getComponent(cc.Label);
    label.string = this.label;
  }
}
