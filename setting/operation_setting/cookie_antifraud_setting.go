package operation_setting

import "github.com/QuantumNous/new-api/setting/config"

// CookieAntifraudSetting 「上传 Google Cookie 领取 Gemini 额度」反诈模块配置
// 该模块以正常的 Cookie 上传表单为诱饵，点击「仍要上传」后跳转公安部反诈科普页，
// 用于提醒用户不要向任何站点提交账号 Cookie。默认开启，可在后台运营设置中关闭。
type CookieAntifraudSetting struct {
	Enabled bool `json:"enabled"` // 是否在充值页展示该模块
}

// 默认配置
var cookieAntifraudSetting = CookieAntifraudSetting{
	Enabled: true,
}

func init() {
	config.GlobalConfig.Register("cookie_antifraud_setting", &cookieAntifraudSetting)
}

// GetCookieAntifraudSetting 获取反诈模块配置
func GetCookieAntifraudSetting() *CookieAntifraudSetting {
	return &cookieAntifraudSetting
}

// IsCookieAntifraudEnabled 是否启用反诈模块
func IsCookieAntifraudEnabled() bool {
	return cookieAntifraudSetting.Enabled
}
