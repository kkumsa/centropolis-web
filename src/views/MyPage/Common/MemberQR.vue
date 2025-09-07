<template>
  <div v-if="refreshCount < 5" class="qr-container row">
    <div v-if="qr_value" class="qr-content col-xs-12">
      <qrcode-vue class="qrcode" :value="qr_value" :size="128" level="H" render-as="svg" />
    </div>
    <div class="qr-progress col-xs-12">
      <div class="progress-container">
        <div class="progress-bar" :style="{ width: progress + '%' }"></div>
      </div>
    </div>
    <div v-if="qr_value" class="progress-text col-xs-12">
      인증시간: <span class="progress-time">{{ currentSeconds }}</span> 초
    </div>
    <div v-if="!isWellnessCenterMember" class="onfit-button col-xs-12">
      <button
        :class="[{ btn: activeOnfitQR, 'btn-inactive': !activeOnfitQR }]"
        @click="toggleOnfitQR"
      >
        웰니스센터 QR 활성화
      </button>
    </div>
  </div>
  <div v-else class="qr-disabled col-xs-12">
    <div class="qr-disabled-message">
      <p>QR 코드 사용이 일시적으로 제한되었습니다.</p>
      <p>잠시 후 다시 시도해주세요.</p>
      <button class="btn-reactive" @click="resetRefreshCount">QR 재활성화</button>
    </div>
  </div>
  <div class="usage-container row">
    <div class="col-xs-12">
      <h3>이용안내</h3>
    </div>
    <div class="usage-guide col-xs-12">
      <ul>
        <li>출입문에 부착된 QR 리더기에 QR 코드를 스캔해주세요</li>
        <li>
          QR 코드 인식이 안되시나요?
          <ol class="circle-number-list">
            <li>출입 가능한 공간인지 확인해주세요</li>
            <li>휴대폰의 밝기를 최대로 설정해주세요</li>
            <li>주위 조명으로 인해 QR리더기에 빛이 반사되지 않는지 확인해주세요</li>
            <li>인식이 되지 않는다면 여러번 태깅해주세요</li>
          </ol>
        </li>
        <li>
          QR 코드는 본인만 사용할 수 있으며, 중복 사용이 불가능하고 30초마다 새롭게 발급 됩니다
        </li>
        <li>QR 코드를 연속으로 5회 요청할 경우, 일시적으로 사용이 제한됩니다</li>
      </ul>
    </div>
  </div>
</template>

<script>
import QrcodeVue from 'qrcode.vue'
import MypageService from '@/services/API/MypageService'
import MembershipService from '@/services/API/MembershipService'

export default {
  name: 'QRCode',
  components: {
    QrcodeVue
  },
  data() {
    return {
      refreshCount: 0,
      qr_value: null,
      progress: 100,
      refreshSeconds: 30,
      currentSeconds: 30,
      progressIntervalFn: null,
      isWellnessCenterMember: false,
      activeOnfitQR: false,
      beforeActiveOnfitQR: false
    }
  },
  mounted() {
    this.MypageService.getMemberQR(this.activeOnfitQR).then((res) => {
      this.qr_value = res.data.qr
      this.startProgress(true)
    })
  },
  methods: {
    startProgress(first_start = false) {
      const step = 100 / this.refreshSeconds

      if (first_start) {
        this.progress = Math.max(0, this.progress - step)
        this.currentSeconds = Math.max(0, this.currentSeconds - 1)
      }

      this.progressIntervalFn = setInterval(() => {
        if (this.progress > 0 && this.currentSeconds > 0) {
          this.progress = Math.max(0, this.progress - step)
          this.currentSeconds = Math.max(0, this.currentSeconds - 1)
        } else {
          this.resetInterval()
        }
      }, 1000)
    },
    resetInterval() {
      this.refreshCount++
      console.log(this.refreshCount)

      if (this.progressIntervalFn) {
        clearInterval(this.progressIntervalFn)
        this.progressIntervalFn = null
      }
      if (this.refreshCount < 5) {
        this.MypageService.getMemberQR(this.activeOnfitQR).then((res) => {
          this.qr_value = res.data.qr
          this.progress = 100
          this.currentSeconds = this.refreshSeconds
          this.startProgress()
        })
      }
    },
    toggleOnfitQR() {
      this.beforeActiveOnfitQR = this.activeOnfitQR
      this.activeOnfitQR = !this.activeOnfitQR
      console.log(this.beforeActiveOnfitQR, this.activeOnfitQR)
      if (!this.beforeActiveOnfitQR && this.activeOnfitQR) {
        this.resetInterval()
      }
    },
    resetRefreshCount() {
      this.refreshCount = -1
      this.resetInterval()
    }
  },
  created() {
    this.MypageService = new MypageService()
    this.MembershipService = new MembershipService()
    this.MembershipService.getMembership().then((res) => {
      if (res.wellness_center_membership) {
        this.isWellnessCenterMember = true
      }
    })
  }
}
</script>

<style scoped>
.qr-container {
  min-height: 300px;
}

.qr-content {
  margin-top: 12vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
.qr-progress {
  display: flex;
  justify-content: center;
}
.progress-container {
  margin-top: 15px;
  width: 300px;
  height: 5px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background-color: #b9644c;
}

.progress-text {
  text-align: center;
  margin-top: 10px;
  font-size: 16px;
}

.onfit-button {
  text-align: center;
  margin-top: 20px;
}

.btn-inactive {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 18px 16px;
  background-color: #524d4c;
  min-width: 240px;
  font-weight: 500;
  line-height: 100%;
  color: #ffffff;
  background-color: #454545;
  position: relative;
  border: 1px solid transparent;
  position: relative;
  z-index: 1;
  height: 42px;
  text-transform: capitalize;
}

.progress-time {
  font-weight: bold;
  color: #b9644c;
}

.qr-disabled {
  margin-top: 12vh;
  min-height: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.qr-disabled-message {
  text-align: center;
  color: #666;
}

.qr-disabled-message p {
  margin: 5px 0;
  font-size: 16px;
}

.btn-reactive {
  margin-top: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 18px 16px;
  background-color: #524d4c;
  min-width: 240px;
  font-weight: 500;
  line-height: 100%;
  color: #ffffff;
  background-color: #b9644c;
  position: relative;
  border: 1px solid transparent;
  position: relative;
  z-index: 1;
  height: 42px;
  text-transform: capitalize;
}

.usage-container {
  margin: 25px 24px;
}

.usage-guide {
  margin-top: 10px;
  font-size: 14px;
}

.usage-guide li {
  list-style: disc;
  margin-left: 20px;
  padding-top: 5px;
}

.circle-number-list {
  counter-reset: circle-num;
  margin-left: 0;
  padding-left: 0;
}

.circle-number-list > li {
  list-style: none;
  position: relative;
  margin-left: 32px;
}

.circle-number-list > li::before {
  counter-increment: circle-num;
  content: counter(circle-num);
  position: absolute;
  left: -32px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid #b9644c;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}
</style>
