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
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

// 公安部「国家反诈中心」科普页（djfw.mps.gov.cn 经常无法访问，改用 mps.gov.cn 文章页）
const ANTIFRAUD_URL =
  'https://www.mps.gov.cn/n2253534/n2253543/c9257095/content.html'

/**
 * 反诈彩蛋：伪装成「上传 Cookie 领额度」的入口。
 * 点击后不会收集任何数据，只弹出一段反诈说明并引导前往国家反诈中心，
 * 目的是让用户直观意识到「任何索要账号 Cookie 的站点都在盗号」。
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
        <DialogContent className='sm:max-w-lg'>
          <DialogHeader>
            <DialogTitle className='flex items-center gap-2 text-base'>
              <ShieldAlert className='text-destructive h-5 w-5 shrink-0' />
              反诈提醒：没有任何正规站点需要你的 Cookie
            </DialogTitle>
            <DialogDescription>
              恭喜你点了这个按钮 —— 这是一次善意的反诈演示。
            </DialogDescription>
          </DialogHeader>
          <div className='space-y-3 text-sm leading-relaxed'>
            <ul className='list-disc space-y-1.5 pl-5'>
              <li>
                Cookie 等同于账号的「免密登录凭证」。拿到它就能直接登录你的
                Google 账号，绕过密码和二次验证。
              </li>
              <li>
                正规的公益站、API 站只会要你的「API Key」，或让你走官方 OAuth
                授权，绝不会索要 Cookie。
              </li>
              <li>
                凡是「上传 Cookie 领额度」的，基本都是在盗号：账号里的邮件、云盘、付款方式、绑定的第三方服务都会被一起拿走。
              </li>
              <li>
                Cookie 一旦泄露无法「收回」，只能立刻修改密码，并在 Google
                账号安全中心登出全部设备。
              </li>
            </ul>
            <p className='font-medium'>
              不信？点下面的「仍要上传」，看看公安部反诈中心怎么说。
            </p>
          </div>
          <DialogFooter className='gap-2 sm:justify-between'>
            <Button variant='outline' onClick={() => setOpen(false)}>
              我知道了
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
