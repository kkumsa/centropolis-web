<template>
  <InnerBanner :BannerImage="banner" BannerTitle="About us" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="gallery-sec cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center" data-aos="fade-down">
        <h2>{{ $t('GALLERY.title') }}</h2>
        <h4>{{ $t('GALLERY.subTitle') }}</h4>
      </div>
      <div class="gallery-img" v-if="paginatedItems?.length">
        <img
          v-for="img in paginatedItems"
          @click="showLightBox(img.id)"
          :key="img.name"
          :src="img.src"
          alt="Building Images"
        />
      </div>
      <ImageModal :isOpen="isOpen" @close="isOpen = false">
        <div class="container">
          <div class="cmn-hdr cmn-hdr-flex">
            <h2>{{ $t('GALLERY.title') }}</h2>
            <h4>{{ $t('GALLERY.subTitle') }}</h4>
          </div>
          <div class="modal-content-container">
            <div class="image-modal-top"></div>
            <div class="left-arrow">
              <img
                class="dsk-arrow"
                src="@/assets/icons/md-left-arrow.svg"
                @click="prevImage"
                alt=""
                height="80"
                width="40"
              />
              <img
                class="mbl-arrow"
                src="@/assets/icons/left-arrow-mbl.svg"
                @click="prevImage"
                alt=""
                height="80"
                width="40"
              />
            </div>
            <div class="slider">
              <div class="slide" v-if="images.find((el) => el.id === this.currentImageIndex)?.src">
                <img
                  :src="images.find((el) => el.id === this.currentImageIndex).src"
                  height="200"
                  width="200"
                  alt=""
                />
              </div>
            </div>
            <div class="right-arrow">
              <img
                class="dsk-arrow"
                src="@/assets/icons/md-right-arrow.svg"
                @click="nextImage"
                alt=""
                height="80"
                width="40"
              />
              <img
                class="mbl-arrow"
                src="@/assets/icons/right-arrow-mbl.svg"
                @click="nextImage"
                alt=""
                height="80"
                width="40"
              />
            </div>
          </div>
        </div>
      </ImageModal>
      <div class="pagination">
        <ul>
          <li :class="pagination.current_page !== 1 ? 'pagination-enable' : 'pagination-disable'">
            <a @click="previousPage"><img src="@/assets/icons/left-arrow.svg" alt="" /></a>
          </li>
          <li
            :class="pagination.current_page === index ? 'active' : ''"
            v-for="index in pagination.total_pages"
            :key="index"
          >
            <a @click="this.pagination.current_page = index">{{ index }}</a>
          </li>
          <li
            :class="
              pagination.current_page !== pagination.total_pages
                ? 'pagination-enable'
                : 'pagination-disable'
            "
          >
            <a @click="nextPage"><img src="@/assets/icons/right-arrow.svg" alt="" /></a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageModal from '@/components/ImageLightBox.vue'
import GALLERY from '@/config/gallery.js'
import BannerImage from '@/assets/images/about-us-banner.jpg'

export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Gallery',
  components: {
    InnerBanner,
    Breadcrumb,
    ImageModal
  },
  computed: {
    paginatedItems() {
      const startIndex = (this.pagination.current_page - 1) * this.pagination.pagination_limit
      const endIndex = startIndex + this.pagination.pagination_limit
      return this.images.slice(startIndex, endIndex)
    }
  },
  data() {
    return {
      startIndex: 0,
      endIndex: 11,
      banner: BannerImage,
      images: GALLERY,
      pagination: {
        current_page: 1,
        pagination_limit: 11,
        total_pages: Math.ceil(GALLERY?.length / 11),
        total_records: GALLERY?.length
      },
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'aboutUs',
          navigate: 'About',
          isChild: 'About'
        },
        {
          name: 'gallery',
          navigate: '',
          isChild: 'About'
        }
      ],
      isOpen: false,
      currentImageIndex: 0
    }
  },
  methods: {
    nextPage() {
      if (this.pagination.current_page < this.pagination.total_pages) {
        this.pagination.current_page++
      }
    },
    previousPage() {
      if (this.pagination.current_page > 1) {
        this.pagination.current_page--
      }
    },
    prevImage() {
      try {
        if (this.currentImageIndex === 1) {
          this.currentImageIndex = this.images[this.images?.length - 1]?.id
        } else {
          this.currentImageIndex--
        }
      } catch (err) {
        console.log('error', err)
      }
    },
    nextImage() {
      try {
        if (this.currentImageIndex === this.images?.length) {
          this.currentImageIndex = this.images[0]?.id
        } else {
          this.currentImageIndex++
        }
      } catch (err) {
        console.log('err', err)
      }
    },
    showLightBox(id) {
      this.currentImageIndex = id
      this.isOpen = true
    }
  }
}
</script>
