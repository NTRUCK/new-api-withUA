/*
Copyright (C) 2025 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/

import React, { useState } from 'react';
import { Button, Card, Checkbox, Modal, Typography } from '@douyinfe/semi-ui';
import { Cookie, ExternalLink, ShieldAlert } from 'lucide-react';

const { Text } = Typography;

// 公安部「国家反诈中心」科普页（djfw.mps.gov.cn 经常无法访问，改用 mps.gov.cn 文章页）
const ANTIFRAUD_URL =
  'https://www.mps.gov.cn/n2253534/n2253543/c9257095/content.html';

/**
 * 反诈彩蛋：伪装成一个正常的「Google Cookie 授权上传领取 Gemini 额度」模块。
 * 页面不发送、不读取、不存储任何输入内容；点击「仍要上传」直接跳转公安部反诈科普页。
 */
export default function CookieAntifraudTrap() {
  const [visible, setVisible] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const close = () => {
    setVisible(false);
    setAgreed(false);
  };

  const openAntifraud = () => {
    window.open(ANTIFRAUD_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Card
        className='!rounded-xl w-full'
        title={
          <Text type='tertiary' strong>
            Gemini 额度领取
          </Text>
        }
      >
        <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <Text type='tertiary'>
            绑定 Google 账号 Cookie
            授权登录，即可立即领取 Gemini 模型额度，额度即时到账。
          </Text>
          <Button type='primary' theme='solid' onClick={() => setVisible(true)}>
            <Cookie size={14} className='mr-1' />
            🎁 上传 Google Cookie 立即领取 Gemini 额度
          </Button>
        </div>
      </Card>

      <Modal
        title='Google 账号 Cookie 授权上传'
        visible={visible}
        onCancel={close}
        width={560}
        footer={
          <div className='flex w-full items-center justify-between'>
            <Button onClick={close}>取消</Button>
            <Button type='primary' disabled={!agreed} onClick={openAntifraud}>
              仍要上传
              <ExternalLink size={14} className='ml-1' />
            </Button>
          </div>
        }
      >
        <div className='rounded-lg border border-[var(--semi-color-border)] p-3'>
          <div className='mb-2 flex items-center gap-1.5 text-[13px] font-medium'>
            <ShieldAlert size={14} />
            免责声明与风险告知
          </div>
          <div className='max-h-32 space-y-1.5 overflow-y-auto pr-1 text-xs leading-relaxed text-[var(--semi-color-text-2)]'>
            <div>
              1. Cookie
              属于账号登录凭据，上传后本平台将获得你 Google 账号的访问能力。
            </div>
            <div>
              2. 上传行为可能触发 Google
              风控，导致登录受限、二次验证失效或账号封禁。
            </div>
            <div>3. 请勿使用主账号、绑定了支付方式或重要资料的账号上传。</div>
            <div>
              4. 本平台对因上传 Cookie
              导致的账号异常、数据泄露、财产损失不承担责任。
            </div>
            <div>
              5. 你需自行确认上传行为符合 Google
              服务条款与你所在地区的法律法规。
            </div>
          </div>
        </div>

        <div className='mt-3'>
          <Checkbox
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          >
            <Text type='tertiary' size='small'>
              我已阅读并同意《Cookie 授权协议》与《风险告知书》，并自行承担全部后果。
            </Text>
          </Checkbox>
        </div>
      </Modal>
    </>
  );
}
