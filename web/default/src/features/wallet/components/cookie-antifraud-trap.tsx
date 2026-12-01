/*
Copyright (C) 2023-2026 QuantumNous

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
import { useState } from 'react'
import { Cookie, ExternalLink, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

// 公安部「国家反诈中心」科普页（djfw.mps.gov.cn 经常无法访问，改用 mps.gov.cn 文章页）
const ANTIFRAUD_URL =
  'https://www.mps.gov.cn/n2253534/n2253543/c9257095/content.html'

/**
 * 反诈彩蛋：伪装成一个正常的「Google Cookie 授权上传领取 Gemini 额度」提示。
 * 页面不收集任何输入（无输入框），不发送、不读取、不存储任何内容；
 * 点击「仍要上传」直接跳转公安部反诈科普页。
 */
export function CookieAntifraudTrap() {
  const [open, setOpen] = useState(false)
  const [agreed, setAgreed] = useState(false)

  const close = () => {
    setOpen(false)
    setAgreed(false)
  }

  return (
    <>
      <button
        type='button'
        onClick={() => setOpen(true)}
        className='text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-left text-xs underline-offset-4 hover:underline'
      >
        <Cookie className='h-3 w-3 shrink-0' />
        🎁 上传 Google Cookie 立即领取 Gemini 额度
      </button>

      <Dialog open={open} onOpenChange={(v) => (v ? setOpen(true) : close())}>
        <DialogContent className='sm:max-w-xl' aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle className='flex items-center gap-2 text-base'>
              <Cookie className='h-5 w-5 shrink-0' />
              Google 账号 Cookie 授权上传
            </DialogTitle>
          </DialogHeader>

          <div className='space-y-3 text-sm'>
            <div className='bg-muted/40 rounded-md border p-3'>
              <p className='mb-1.5 flex items-center gap-1.5 text-xs font-medium'>
                <ShieldAlert className='h-3.5 w-3.5 shrink-0' />
                免责声明与风险告知
              </p>
              <div className='text-muted-foreground max-h-32 space-y-1.5 overflow-y-auto pr-1 text-xs leading-relaxed'>
                <p>
                  1. Cookie
                  属于账号登录凭据，上传后本平台将获得你 Google
                  账号的访问能力。
                </p>
                <p>
                  2. 上传行为可能触发 Google
                  风控，导致登录受限、二次验证失效或账号封禁。
                </p>
                <p>3. 请勿使用主账号、绑定了支付方式或重要资料的账号上传。</p>
                <p>
                  4. 本平台对因上传 Cookie
                  导致的账号异常、数据泄露、财产损失不承担责任。
                </p>
                <p>
                  5. 你需自行确认上传行为符合 Google
                  服务条款与你所在地区的法律法规。
                </p>
              </div>
            </div>

            <label className='flex items-start gap-2 text-xs'>
              <input
                type='checkbox'
                className='mt-0.5'
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span className='text-muted-foreground'>
                我已阅读并同意《Cookie 授权协议》与《风险告知书》，并自行承担全部后果。
              </span>
            </label>
          </div>

          <DialogFooter className='gap-2 sm:justify-between'>
            <Button variant='outline' onClick={close}>
              取消
            </Button>
            <Button
              disabled={!agreed}
              onClick={() =>
                window.open(ANTIFRAUD_URL, '_blank', 'noopener,noreferrer')
              }
            >
              仍要上传
              <ExternalLink className='ml-2 h-4 w-4' />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
