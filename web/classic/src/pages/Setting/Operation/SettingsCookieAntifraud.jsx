import React, { useEffect, useRef, useState } from 'react';
import { Button, Col, Form, Row, Spin, Typography } from '@douyinfe/semi-ui';
import { API, compareObjects, showError, showSuccess, showWarning } from '../../../helpers';
import { useTranslation } from 'react-i18next';

export default function SettingsCookieAntifraud(props) {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const refForm = useRef();
  const [inputs, setInputs] = useState({
    'cookie_antifraud_setting.enabled': true,
  });
  const [initial, setInitial] = useState(inputs);
  const change = (key) => (value) => setInputs((old) => ({ ...old, [key]: value }));

  useEffect(() => {
    const next = {};
    for (const key of Object.keys(inputs)) {
      if (props.options[key] !== undefined) next[key] = props.options[key];
    }
    setInputs(next);
    setInitial(structuredClone(next));
    refForm.current?.setValues(next);
  }, [props.options]);

  const save = async () => {
    const updates = compareObjects(inputs, initial);
    if (!updates.length) return showWarning(t('你似乎并没有修改什么'));
    setLoading(true);
    try {
      const responses = await Promise.all(updates.map(({ key }) => API.put('/api/option/', { key, value: String(inputs[key]) })));
      const failed = responses.find((res) => !res?.data?.success);
      if (failed) return showError(failed.data.message);
      showSuccess(t('保存成功'));
      props.refresh();
    } catch {
      showError(t('保存失败，请重试'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Spin spinning={loading}>
      <Form values={inputs} getFormApi={(api) => (refForm.current = api)}>
        <Form.Section text='Gemini 额度领取（反诈提示模块）'>
          <Typography.Text type='tertiary'>
            在充值页展示「上传 Google Cookie 立即领取 Gemini 额度」入口。用户点击「仍要上传」后会跳转公安部反诈科普页，页面不会收集、发送或存储任何输入内容。关闭后该模块不再展示。
          </Typography.Text>
          <Row gutter={16} className='mt-4'>
            <Col xs={24} sm={12} md={8}>
              <Form.Switch field='cookie_antifraud_setting.enabled' label='启用该模块' onChange={change('cookie_antifraud_setting.enabled')} />
            </Col>
          </Row>
        </Form.Section>
      </Form>
      <Button onClick={save}>保存反诈模块设置</Button>
    </Spin>
  );
}
