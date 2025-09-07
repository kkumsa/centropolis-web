<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Visitor" />
  <Breadcrumb :links="breadcrumbData" />

  <div class="visitor-main-panel cmn-main-gap">
    <div class="small-container">
      <div class="cmn-hdr text-center" data-aos="fade-down">
        <h2>{{ $t('VISITOR.MAINHOME.title') }}</h2>
        <h4>{{ $t('VISITOR.MAINHOME.subTitle') }}</h4>
      </div>
      <div class="visitors-btn-sec mb-60">
        <div class="visitors-btntab d-flex">
          <button type="button" class="btn outline outline-red" @click="openFilePicker">
            <span
              ><svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M2.40039 13.6001C2.40039 13.1583 2.75856 12.8001 3.20039 12.8001H12.8004C13.2422 12.8001 13.6004 13.1583 13.6004 13.6001C13.6004 14.0419 13.2422 14.4001 12.8004 14.4001H3.20039C2.75856 14.4001 2.40039 14.0419 2.40039 13.6001ZM5.03471 5.36578C4.72229 5.05336 4.72229 4.54683 5.03471 4.23441L7.43471 1.83441C7.58473 1.68438 7.78822 1.6001 8.00039 1.6001C8.21256 1.6001 8.41605 1.68438 8.56608 1.83441L10.9661 4.23441C11.2785 4.54683 11.2785 5.05336 10.9661 5.36578C10.6537 5.6782 10.1471 5.6782 9.83471 5.36578L8.80039 4.33147V10.4001C8.80039 10.8419 8.44222 11.2001 8.00039 11.2001C7.55856 11.2001 7.20039 10.8419 7.20039 10.4001L7.20039 4.33147L6.16608 5.36578C5.85366 5.6782 5.34713 5.6782 5.03471 5.36578Z"
                  fill="#B9644C"
                /></svg
            ></span>
            {{ $t('VISITOR.MAINHOME.upload') }}
          </button>
          <a href="/uploads/sample_visitor_updated.xls" download class="btn">
            <span
              ><svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M2.40039 13.6001C2.40039 13.1583 2.75856 12.8001 3.20039 12.8001H12.8004C13.2422 12.8001 13.6004 13.1583 13.6004 13.6001C13.6004 14.0419 13.2422 14.4001 12.8004 14.4001H3.20039C2.75856 14.4001 2.40039 14.0419 2.40039 13.6001ZM5.03471 7.43441C5.34712 7.12199 5.85366 7.12199 6.16608 7.43441L7.20039 8.46873L7.20039 2.4001C7.20039 1.95827 7.55856 1.6001 8.00039 1.6001C8.44222 1.6001 8.80039 1.95827 8.80039 2.4001V8.46873L9.83471 7.43441C10.1471 7.12199 10.6537 7.12199 10.9661 7.43441C11.2785 7.74683 11.2785 8.25336 10.9661 8.56578L8.56608 10.9658C8.41605 11.1158 8.21256 11.2001 8.00039 11.2001C7.78822 11.2001 7.58473 11.1158 7.43471 10.9658L5.03471 8.56578C4.72229 8.25336 4.72229 7.74683 5.03471 7.43441Z"
                  fill="white"
                />
              </svg>
            </span>
            {{ $t('VISITOR.MAINHOME.download') }}
          </a>
        </div>
      </div>

      <div class="col-row visitor-mainrow">
        <div class="col-6">
          <a
            @click="
              $router.push({
                name: 'VisitorReservationApplicaton',
                params: { visit_id: 0 }
              })
            "
          >
            <div class="book-box" data-aos="fade-up">
              <figure>
                <img src="@/assets/images/visitor-back-img.jpg" alt="" />
              </figure>
              <div class="book-content">
                <div class="user-ic">
                  <img src="@/assets/icons/user-icon.svg" alt="" />
                </div>
                <h5>{{ $t('VISITOR.MAINHOME.tabBooktitle') }}</h5>
                <h4>{{ $t('VISITOR.MAINHOME.tabBookSubtitle') }}</h4>
              </div>
              <div class="book-mall-logo">
                <div class="mall-logo">
                  <img src="@/assets/images/mall-main-logo.svg" alt="" />
                </div>
                <!-- <div class="mall-logo-centropolis"><img src="@/assets/images/mall-light-centropolis-logo.svg" alt="" /></div> -->
              </div>
            </div>
          </a>
        </div>
        <div class="col-6">
          <a @click="$router.push({ name: 'VisitorReservationInquiryResult' })">
            <div class="book-box" data-aos="fade-up">
              <figure>
                <img src="@/assets/images/visitor-back-img1.jpg" alt="" />
              </figure>
              <div class="book-content">
                <div class="user-ic">
                  <img src="@/assets/icons/note-pencil.svg" alt="" />
                </div>
                <h5>{{ $t('VISITOR.MAINHOME.tabInquirytitle') }}</h5>
                <h4>{{ $t('VISITOR.MAINHOME.tabInquirySubtitle') }}</h4>
              </div>
              <div class="book-mall-logo">
                <div class="mall-logo">
                  <img src="@/assets/images/mall-main-logo.svg" alt="" />
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
      <SimpleModal :isOpen="isOpen" :btnName="$t('MODAL.Confirm')" @close="isOpen = false">
        <div v-if="errorTitle">
          <h5>{{ errorTitle }}</h5>
          <p v-if="errorMsg">{{ errorMsg }}</p>
        </div>
        <div v-if="!errorTitle">
          <h5 v-if="errorMsg">{{ errorMsg }}</h5>
        </div>
      </SimpleModal>
    </div>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import SimpleModal from '@/components/SimpleModal.vue'
import BannerImage from '@/assets/images/tenant-service-home-banner.jpg'
import VisitorService from '../../services/API/VisitorService'
export default {
  name: 'VisitorReservationMain',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal
  },
  data() {
    return {
      isOpen: false,
      errorMsg: '',
      errorTitle: '',
      banner: BannerImage,
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'visitor',
          navigate: '',
          isChild: 'Home'
        }
      ]
    }
  },
  methods: {
    downloadSampleExcel() {
      // Replace "sample.xlsx" with your actual sample Excel file name and path

      const fileName = 'sample_visitor.xlsx'
      const fileUrl = `/uploads/sample_visitor.xls` // Relative path to the sample Excel file

      // Create an anchor element
      const downloadLink = document.createElement('a')
      downloadLink.href = fileUrl
      downloadLink.setAttribute('download', fileName)

      // Append the anchor element to the document
      document.body.appendChild(downloadLink)

      // Simulate a click event on the anchor element to trigger the download
      downloadLink.click()

      // Clean up and remove the anchor element
      document.body.removeChild(downloadLink)
    },
    openFilePicker() {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = '.xlsx, .xls'
      input.addEventListener('change', this.handleFileUpload)
      input.click()
    },
    async handleFileUpload(event) {
      try {
        const file = event.target.files[0]
        const formData = new FormData()
        formData.append('file_name', file)
        this.VisitorService.uploadvisitorExcel(formData)
          .then((res) => {
            console.log('res=====>>>', res)
            this.isOpen = true
            // this.errorModal = false
            // this.errorExcel = null
            this.errorTitle = res?.title
            this.errorMsg = res?.message
            // this.errorExcel = res?.error_message.map(el => el.replaceAll('&quot;', ''))
          })
          .catch((err) => {
            console.log('err====>>>>>', err?.response?.data)
            // this.errorExcel = null
            const error = err?.response?.data
            console.log('errroooo', error)
            this.errorTitle = error?.title
            this.errorMsg = error?.message
            // if (error?.message) {
            //     this.errorMsg = error?.message
            //     // this.errorExcel = error?.error_message.map(el => el.replaceAll('&quot;', ''))
            // }
            this.isOpen = true
            // this.errorModal = true
          })
      } catch (err) {
        console.log(err)
      }
    }
  },
  created() {
    this.VisitorService = new VisitorService()
  }
}
</script>
