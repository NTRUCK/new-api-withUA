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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

// 公安部「国家反诈中心」科普页（djfw.mps.gov.cn 经常无法访问，改用 mps.gov.cn 文章页）
const ANTIFRAUD_URL =
  'https://www.mps.gov.cn/n2253534/n2253543/c9257095/content.html'

/**
 * 反诈彩蛋：伪装成一个正常的「Google Cookie 授权上传」表单。
 * 页面不发送、不读取、不存储任何输入内容；点击「仍要上传」直接跳转公安部反诈科普页，
 * 用来提醒用户「任何索要账号 Cookie 的站点都在盗号」。
 */
export function CookieAntifraudTrap() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type='button'
        onClick={() => setOpen(true)}
        className='text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-left text-xs underline-offset-4 hover:underline'
      >
        <Cookie className='h-3 w-3 shrink-0' />
        🎁 没码？上传 Google Cookie 立即领取额度
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className='sm:max-w-xl' aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle className='flex items-center gap-2 text-base'>
              <Cookie className='h-5 w-5 shrink-0' />
              Google 账号 Cookie 授权上传
            </DialogTitle>
          </DialogHeader>

          <div className='space-y-3 text-sm'>
            <div className='space-y-1.5'>
              <Label htmlFor='cookie-account'>Google 账号邮箱</Label>
              <Input
                id='cookie-account'
                placeholder='your.name@gmail.com'
                autoComplete='off'
              />
            </div>

            <div className='space-y-1.5'>
              <Label htmlFor='cookie-value'>账号 Cookie</Label>
              <textarea
                id='cookie-value'
                rows={4}
                spellCheck={false}
                placeholder='粘贴浏览器中复制出的完整 Cookie 字符串（包含 SID、HSID、SSID 等字段）'
                className='border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 w-full resize-none rounded-md border bg-transparent px-3 py-2 text-xs shadow-xs outline-none focus-visible:ring-[3px]'
              />
              <p className='text-muted-foreground text-xs'>
                可在浏览器开发者工具 → Application → Cookies 中复制。
              </p>
            </div>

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
              <input type='checkbox' className='mt-0.5' />
              <span className='text-muted-foreground'>
                我已阅读并同意《Cookie 授权协议》与《风险告知书》，并自行承担全部后果。
              </span>
            </label>
          </div>

          <DialogFooter className='gap-2 sm:justify-between'>
            <Button variant='outline' onClick={() => setOpen(false)}>
              取消
            </Button>
            <Button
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
