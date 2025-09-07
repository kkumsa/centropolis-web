<template>
  <div class="inner-wrapper">
    <Breadcrumb :links="breadcrumbData" />
    <div class="tenant-company-staff-panel cmn-main-gap">
      <div class="container">
        <div class="cmn-hdr text-center">
          <h2>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.title') }}</h2>
        </div>
        <div class="company-staff-tab-block">
          <form method="">
            <TabWrapper :activeTab="activeTab" @selectedTab="switchTab">
              <Tabs title="executiveLounge">
                <!-- My page_Reservation Management & Inquiry_Executive Lounge -->
                <p class="tble-sub-hdr" v-if="!isExecutiveDetail">
                  {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.total')
                  }}<span>{{ executiveLoungeList?.length }}</span
                  >{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.items') }}
                </p>
                <div class="table-wrapper management-table" v-if="!isExecutiveDetail">
                  <table class="table">
                    <thead>
                      <tr>
                        <th>
                          {{
                            $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.tableHeader.no')
                          }}
                        </th>
                        <th>
                          {{
                            $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.tableHeader.name')
                          }}
                        </th>
                        <th>
                          {{
                            $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.tableHeader.email')
                          }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.tableHeader.contact'
                            )
                          }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.tableHeader.dateOfUse'
                            )
                          }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.tableHeader.usageHours'
                            )
                          }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.tableHeader.status'
                            )
                          }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.tableHeader.requestDate'
                            )
                          }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.tableHeader.upload'
                            )
                          }}
                        </th>
                      </tr>
                    </thead>
                    <tbody v-if="executiveLoungeList?.length">
                      <tr
                        class="cursor-point"
                        v-for="(lounge, index) in executiveLoungeList"
                        :key="index"
                        @click="requestDetailExecutive(lounge)"
                      >
                        <td>
                          <span class="t-gray">{{ executiveLoungeList?.length - index }}</span>
                        </td>
                        <td>
                          {{ lounge.name }}
                        </td>
                        <td>
                          <a>{{ lounge.email }}</a>
                        </td>
                        <td>
                          <a>{{
                            lounge.contact_no.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
                          }}</a>
                        </td>
                        <td>{{ lounge.reservation_date }}</td>
                        <td>{{ lounge.usage_hours }}</td>
                        <td>
                          <span
                            :class="
                              lounge.status === 'cancelled' || lounge.status === 'rejected'
                                ? 'tag-number t-orange '
                                : lounge.status === 'used'
                                  ? 'tag-number t-gray'
                                  : 'tag-number t-black'
                            "
                            >{{ lounge.display_status }}</span
                          >
                        </td>
                        <td>{{ lounge.request_date }}</td>
                        <td v-show="lounge.contract_uploaded === 'y'">
                          <span>
                            <img
                              class="uploadContract"
                              style="filter: grayscale(100%); opacity: 0.6"
                              src="@/assets/icons/upload.svg"
                            />
                          </span>
                        </td>
                        <td
                          @click.stop="openFilePicker('lounge', lounge.id)"
                          v-show="lounge.contract_uploaded === 'n'"
                        >
                          <span>
                            <img class="uploadContract" src="@/assets/icons/upload.svg" />
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div class="pagination" v-if="!isExecutiveDetail">
                  <ul>
                    <li
                      :class="
                        executivePagination.current_page !== 1
                          ? 'pagination-enable'
                          : 'pagination-disable'
                      "
                    >
                      <a
                        ><img
                          src="@/assets/icons/left-arrow.svg"
                          alt="left"
                          @click="
                            requestExecutiveLoungeList({
                              limit: this.executivePagination.pagination_limit,
                              page: 1
                            })
                          "
                      /></a>
                    </li>
                    <li
                      :class="executivePagination.current_page === index ? 'active' : ''"
                      v-for="index in executivePagination.total_pages"
                      :key="index"
                    >
                      <a
                        @click="
                          requestExecutiveLoungeList({
                            limit: this.executivePagination.pagination_limit,
                            page: index
                          })
                        "
                        >{{ index }}</a
                      >
                    </li>
                    <li
                      :class="
                        executivePagination.current_page !== executivePagination.total_pages
                          ? 'pagination-enable'
                          : 'pagination-disable'
                      "
                    >
                      <a
                        ><img
                          src="@/assets/icons/right-arrow.svg"
                          alt="right"
                          @click="
                            requestExecutiveLoungeList({
                              limit: this.executivePagination.pagination_limit,
                              page: this.executivePagination.total_pages
                            })
                          "
                      /></a>
                    </li>
                  </ul>
                </div>

                <!-- My page_Reservation Management & Inquiry_Executive Lounge_Details_Occupant Employee Account -->
                <div class="signup-items" v-if="isExecutiveDetail && executiveDetailData">
                  <div class="personal-cmnhead flex-heading mbl-vw">
                    <h3>
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.title') }}
                    </h3>
                    <!-- <button v-if="executiveDetailData.can_cancel === 'y'" type="button"
                                            @click=" requestCancelExecutiveLoungeReservation(executiveDetailData.id)"
                                            :style="{ cursor: executiveDetailData.can_cancel_button_enabled === 'y' ? 'pointer' : 'default' }"
                                            :disabled="executiveDetailData.can_cancel_button_enabled === 'y' ? false : true"
                                            :class="executiveDetailData.can_cancel_button_enabled === 'y' ? 'btn outline outline-red small' : 'btn outline disable small'">{{
                                                $t(`MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.${executiveDetailData.can_cancel_button_enabled
                                                    === 'y' ? 'cancel' : 'cancelled'}`) }}</button> -->
                  </div>
                  <div class="col-row col-form-row">
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.name')
                        }}</label>
                        <p>{{ executiveDetailData.name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.tenantCompany'
                          )
                        }}</label>
                        <p>{{ executiveDetailData.company_name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.email')
                        }}</label>
                        <p>
                          <a>{{ executiveDetailData.email }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.contact')
                        }}</label>
                        <p>
                          <a>{{
                            executiveDetailData.contact.replace(
                              /^(\d{3})(\d{4})(\d{4})$/,
                              '$1-$2-$3'
                            )
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.dateOfUse')
                        }}</label>
                        <p>{{ executiveDetailData.reservation_date }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.usageTime')
                        }}</label>
                        <p>{{ executiveDetailData.usage_hours }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.startTime')
                        }}</label>
                        <p>
                          {{
                            executiveDetailData.start_time.split(':')[0] +
                            ':' +
                            executiveDetailData.start_time.split(':')[1]
                          }}
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.endTime')
                        }}</label>
                        <p>
                          {{
                            executiveDetailData.end_time.split(':')[0] +
                            ':' +
                            executiveDetailData.end_time.split(':')[1]
                          }}
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.equipments')
                        }}</label>
                        <p>{{ executiveDetailData.equipments }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.NumberParticipants'
                          )
                        }}</label>
                        <p>{{ executiveDetailData.no_of_participants }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.status')
                        }}</label>
                        <p>{{ executiveDetailData.display_status }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.labels.paymentMethod'
                          )
                        }}</label>
                        <p>{{ executiveDetailData.display_payment_method }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="btn-group mt-60">
                    <button
                      type="button"
                      @click="isExecutiveDetail = false"
                      class="btn outline btn-mbl"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.toListBtn') }}
                    </button>
                    <button
                      type="button"
                      :disabled="executiveDetailData.can_edit === 'n'"
                      @click="
                        $router.push({
                          name: 'AmentiesExecutiveLoungeReservation',
                          params: { id: executiveDetailData.id }
                        })
                      "
                      :class="executiveDetailData.can_edit === 'n' ? 'btn outline disable' : 'btn'"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.edit') }}
                    </button>
                  </div>
                </div>
              </Tabs>
              <Tabs title="conferenceRoom">
                <!-- My page_reservation management & inquiry_meeting room -->
                <p class="tble-sub-hdr" v-if="!isConferenceDetail">
                  {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.total')
                  }}<span>{{ conferenceReservationList?.length }}</span
                  >{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.items') }}
                </p>
                <div class="table-wrapper management-table" v-if="!isConferenceDetail">
                  <table class="table">
                    <thead>
                      <tr>
                        <th>
                          {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.tableHeader.no') }}
                        </th>
                        <th>
                          {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.tableHeader.name') }}
                        </th>
                        <th>
                          {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.tableHeader.email') }}
                        </th>
                        <th>
                          {{
                            $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.tableHeader.contact')
                          }}
                        </th>
                        <th>
                          {{
                            $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.tableHeader.dateOfUse')
                          }}
                        </th>
                        <th>
                          {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.tableHeader.status') }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.tableHeader.requestDate'
                            )
                          }}
                        </th>
                        <th>
                          {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.tableHeader.upload') }}
                        </th>
                      </tr>
                    </thead>
                    <tbody v-if="conferenceReservationList?.length">
                      <tr
                        class="cursor-point"
                        v-for="(conference, index) in conferenceReservationList"
                        :key="index"
                        @click="requestDetailConference(conference)"
                      >
                        <td>
                          <span class="t-gray">{{
                            conferenceReservationList?.length - index
                          }}</span>
                        </td>
                        <td>
                          {{ conference.name }}
                        </td>
                        <td>
                          <a href="mailto:test1@centropolis.com">{{ conference.email }}</a>
                        </td>
                        <td>
                          <a href="tel:01000000000">{{
                            conference.mobile.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
                          }}</a>
                        </td>
                        <td>{{ conference.reservation_date }}</td>
                        <td>
                          <!--span class="t-red">승인 완료</span-->
                          <span
                            :class="
                              conference.status === 'cancelled' || conference.status === 'rejected'
                                ? 'tag-number t-orange '
                                : conference.status === 'used'
                                  ? 'tag-number t-gray'
                                  : 'tag-number t-black'
                            "
                            >{{ conference.display_status }}</span
                          >
                        </td>
                        <td>{{ conference.request_date }}</td>
                        <td v-show="conference.contract_uploaded === 'y'">
                          <span>
                            <img
                              class="uploadContract"
                              style="filter: grayscale(100%); opacity: 0.6"
                              src="@/assets/icons/upload.svg"
                            />
                          </span>
                        </td>
                        <td
                          @click.stop="openFilePicker('conference', conference.conference_id)"
                          v-show="conference.contract_uploaded === 'n'"
                        >
                          <span>
                            <img class="uploadContract" src="@/assets/icons/upload.svg" />
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div class="pagination" v-if="!isConferenceDetail">
                  <ul>
                    <li
                      :class="
                        conferencePagination.current_page !== 1
                          ? 'pagination-enable'
                          : 'pagination-disable'
                      "
                    >
                      <a
                        ><img
                          src="@/assets/icons/left-arrow.svg"
                          alt=""
                          @click="
                            requestConferenceReservatonList({
                              limit: this.conferencePagination.pagination_limit,
                              page: 1
                            })
                          "
                      /></a>
                    </li>
                    <li
                      :class="conferencePagination.current_page === index ? 'active' : ''"
                      v-for="index in conferencePagination.total_pages"
                      :key="index"
                    >
                      <a
                        @click="
                          requestConferenceReservatonList({
                            limit: this.conferencePagination.pagination_limit,
                            page: index
                          })
                        "
                        >{{ index }}</a
                      >
                    </li>
                    <li
                      :class="
                        conferencePagination.current_page !== conferencePagination.total_pages
                          ? 'pagination-enable'
                          : 'pagination-disable'
                      "
                    >
                      <a
                        ><img
                          src="@/assets/icons/right-arrow.svg"
                          alt=""
                          @click="
                            requestConferenceReservatonList({
                              limit: this.conferencePagination.pagination_limit,
                              page: this.conferencePagination.total_pages
                            })
                          "
                      /></a>
                    </li>
                  </ul>
                </div>

                <!-- My page_reservation managementv & inquiry_meeting room_ details_resident company employee account -->
                <div class="signup-items" v-if="isConferenceDetail && conferenceDetailData">
                  <div class="personal-cmnhead flex-heading mbl-vw">
                    <h3>
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.title') }}
                    </h3>
                    <!-- <button v-if="conferenceDetailData.can_cancel === 'y'" type="button"
                                            @click=" requestCancelConferenceReservation(conferenceDetailData.conference_id)"
                                            :style="{ cursor: conferenceDetailData.can_cancel_button_enabled === 'y' ? 'pointer' : 'default' }"
                                            :disabled="conferenceDetailData.can_cancel_button_enabled === 'y' ? false : true"
                                            :class="conferenceDetailData.can_cancel_button_enabled === 'y' ? 'btn outline outline-red small' : 'btn outline disable small'">{{
                                                $t(`MYPAGE.AMENITYRESERVATIONHISTORY.EXECUTIVELOUNGE.${conferenceDetailData.can_cancel_button_enabled
                                                    === 'y' ? 'cancel' : 'cancelled'}`) }}</button> -->
                  </div>
                  <div class="col-row col-form-row">
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.name')
                        }}</label>
                        <p>{{ conferenceDetailData.name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.tenantCompany')
                        }}</label>
                        <p>{{ conferenceDetailData.company_name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>
                          {{
                            $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.email')
                          }}</label
                        >
                        <p>
                          <a href="mailto:test1@centropolis.com" target="_blank">{{
                            conferenceDetailData.email
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.contact')
                        }}</label>
                        <p>
                          <a href="callto:01000000000" target="_blank">{{
                            conferenceDetailData.mobile.replace(
                              /^(\d{3})(\d{4})(\d{4})$/,
                              '$1-$2-$3'
                            )
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.dateOfUse')
                        }}</label>
                        <p>{{ conferenceDetailData.reservation_date }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.usageTime')
                        }}</label>
                        <p>{{ conferenceDetailData.usage_time }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.meetingPackage')
                        }}</label>
                        <p>
                          {{
                            Number(conferenceDetailData.package_id)
                              ? conferenceDetailData.package_name
                              : $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.NoPackage')
                          }}
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.conferenceRoom')
                        }}</label>
                        <p>
                          {{
                            conferenceDetailData.desired_conference_hall_id
                              ? conferenceDetailData.display_desired_conference_hall_name
                              : $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.NoPackage')
                          }}
                        </p>
                      </div>
                    </div>
                    <div class="col-12">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.detail')
                        }}</label>
                        <p>{{ conferenceDetailData.description }}</p>
                      </div>
                    </div>
                    <div class="col-12">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.equipments')
                        }}</label>
                        <p>{{ conferenceDetailData.equipments }}</p>
                      </div>
                    </div>
                    <div class="col-12">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.labels.status')
                        }}</label>
                        <p>{{ conferenceDetailData.display_status }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="btn-group mt-60">
                    <button
                      type="button"
                      @click="isConferenceDetail = false"
                      class="btn outline btn-mbl"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.toListBtn') }}
                    </button>
                    <button
                      type="button"
                      :disabled="conferenceDetailData.can_edit === 'n'"
                      @click="
                        $router.push({
                          name: 'ConferenceRoomReservation',
                          params: { id: conferenceDetailData.conference_id }
                        })
                      "
                      :class="conferenceDetailData.can_edit === 'n' ? 'btn outline disable' : 'btn'"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.CONFERENCE.edit') }}
                    </button>
                  </div>
                </div>
              </Tabs>
              <Tabs title="fitness">
                <!-- My page_reservation management & inquiry_fitness -->
                <p class="tble-sub-hdr" v-if="!displayFitness">
                  {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.total')
                  }}<span>{{ fitnessReservationList?.length }}</span
                  >{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.items') }}
                </p>
                <div class="table-wrapper management-table" v-if="!displayFitness">
                  <table class="table">
                    <thead>
                      <tr>
                        <th>
                          {{
                            $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.tableHeader.no')
                          }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.tableHeader.category'
                            )
                          }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.tableHeader.dateOfUse'
                            )
                          }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.tableHeader.status'
                            )
                          }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.tableHeader.requestDate'
                            )
                          }}
                        </th>
                      </tr>
                    </thead>
                    <tbody v-if="fitnessReservationList?.length">
                      <tr
                        class="cursor-point"
                        v-for="(fit, index) in fitnessReservationList"
                        :key="fit.id"
                        @click="requestFitnessDetail(fit)"
                      >
                        <td>
                          <span class="t-gray">{{ fitnessReservationList?.length - index }}</span>
                        </td>
                        <td>
                          {{ fit.display_category }}
                        </td>
                        <td>{{ fit.reservation_date }}</td>
                        <td>
                          <span
                            :class="
                              fit.status === 'cancelled' || fit.status === 'rejected'
                                ? 'tag-number t-orange '
                                : fit.status === 'used'
                                  ? 'tag-number t-gray'
                                  : 'tag-number t-black'
                            "
                            >{{ fit.display_status }}</span
                          >
                        </td>
                        <td>{{ fit.request_date }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div class="pagination" v-if="!displayFitness">
                  <ul>
                    <li
                      :class="
                        fitnessPagination.current_page !== 1
                          ? 'pagination-enable'
                          : 'pagination-disable'
                      "
                    >
                      <a
                        ><img
                          src="@/assets/icons/left-arrow.svg"
                          alt="left"
                          @click="
                            requestFitnessReservationList({
                              limit: this.fitnessPagination.pagination_limit,
                              page: 1
                            })
                          "
                      /></a>
                    </li>
                    <li
                      :class="fitnessPagination.current_page === index ? 'active' : ''"
                      v-for="index in fitnessPagination.total_pages"
                      :key="index"
                    >
                      <a
                        @click="
                          requestFitnessReservationList({
                            limit: this.fitnessPagination.pagination_limit,
                            page: index
                          })
                        "
                        >{{ index }}</a
                      >
                    </li>
                    <li
                      :class="
                        fitnessPagination.current_page !== fitnessPagination.total_pages
                          ? 'pagination-enable'
                          : 'pagination-disable'
                      "
                    >
                      <a
                        ><img
                          src="@/assets/icons/right-arrow.svg"
                          alt="right"
                          @click="
                            requestFitnessReservationList({
                              limit: this.fitnessPagination.pagination_limit,
                              page: this.fitnessPagination.total_pages
                            })
                          "
                      /></a>
                    </li>
                  </ul>
                </div>
                <!-- My page_reservation management & inquiry_fitness_detail_GX -->
                <div
                  class="signup-items"
                  v-if="fitnessDetailData.category === 'gx' && displayFitness"
                >
                  <div class="gx-top">
                    <div class="personal-cmnhead flex-heading mbl-vw">
                      <h3>
                        {{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.gxTitle'
                          )
                        }}
                      </h3>
                    </div>
                    <div class="col-row col-form-row">
                      <div class="col-6">
                        <div class="form-group reservation-result">
                          <label>{{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.gxlabels.programName'
                            )
                          }}</label>
                          <p>{{ fitnessDetailData.program_name }}</p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="form-group reservation-result">
                          <label>{{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.gxlabels.dayWeek'
                            )
                          }}</label>
                          <span
                            v-for="(day, index) in fitnessDetailData.day_of_week"
                            :key="day.value"
                            >{{ day.value }}
                            <span v-if="fitnessDetailData.day_of_week.length !== index + 1"
                              >,</span
                            ></span
                          >
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="form-group reservation-result">
                          <label>{{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.gxlabels.timeInformation'
                            )
                          }}</label>
                          <p>
                            {{ fitnessDetailData.start_time }} ~
                            {{ fitnessDetailData.end_time }}
                          </p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="form-group reservation-result">
                          <label>{{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.gxlabels.usageAmount'
                            )
                          }}</label>
                          <p>
                            {{ $t('FITNESS.GXPROGRAM.labelsOne.KRW') }}
                            {{ fitnessDetailData.usage_amount.toLocaleString('en-US') }}
                            {{ $t('FITNESS.GXPROGRAM.labelsOne.permonth') }}
                          </p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="form-group reservation-result">
                          <label>{{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.gxlabels.dateOfUse'
                            )
                          }}</label>
                          <p>{{ fitnessDetailData.date_of_use }}</p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="form-group reservation-result">
                          <label>{{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.gxlabels.applicationPeriod'
                            )
                          }}</label>
                          <p>{{ fitnessDetailData.application_period }}</p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="form-group reservation-result">
                          <label>{{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.gxlabels.applicationPeople'
                            )
                          }}</label>
                          <p>
                            {{ fitnessDetailData.applied_nop }} /
                            {{ fitnessDetailData.no_of_people }}
                          </p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="form-group reservation-result">
                          <label>{{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.gxlabels.instructor'
                            )
                          }}</label>
                          <!-- <p>{{ fitnessDetailData.instructor }}</p> -->
                          <p>
                            {{
                              fitnessDetailData.instructor
                                ? fitnessDetailData.instructor
                                : $t(
                                    'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.gxlabels.Noinstructor'
                                  )
                            }}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="personal-cmnhead flex-heading mbl-vw">
                    <h3>
                      {{
                        $t(
                          'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.reservationTitle'
                        )
                      }}
                    </h3>
                    <!-- <button type="button" class="btn outline disable small">예약 취소</button> -->
                  </div>
                  <div class="col-row col-form-row">
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.reslabels.name'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.reslabels.tenantCompany'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.company_name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.reslabels.email'
                          )
                        }}</label>
                        <p>
                          <a>{{ fitnessDetailData.email }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.reslabels.contact'
                          )
                        }}</label>
                        <p>
                          <a>{{
                            fitnessDetailData.mobile.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.GXPROGRAM.reslabels.status'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.display_status }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="btn-group mt-60">
                    <button
                      type="button"
                      @click="displayFitness = false"
                      class="btn outline btn-mbl"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.toListBtn') }}
                    </button>
                    <button
                      type="button"
                      :disabled="fitnessDetailData.can_edit === 'n'"
                      @click="
                        $router.push({
                          name: 'FitnessReservation',
                          params: {
                            id: fitnessDetailData.id,
                            category: 'ReserveGX'
                          }
                        })
                      "
                      :class="fitnessDetailData.can_edit === 'n' ? 'btn outline disable' : 'btn'"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.edit') }}
                    </button>
                  </div>
                </div>
                <!-- My page_reservation management & inquiry_fitness_detail_paid PT -->
                <div
                  class="signup-items"
                  v-if="fitnessDetailData.category === 'pt' && displayFitness"
                >
                  <div class="personal-cmnhead flex-heading mbl-vw">
                    <h3 class="flx">
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.PAIDPT.title') }}
                      <span class="cmnhead-sub"
                        >{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.PAIDPT.catgoryTitle'
                          )
                        }}
                      </span>
                    </h3>
                  </div>
                  <div class="col-row col-form-row">
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.PAIDPT.labels.name'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.PAIDPT.labels.tenantCompany'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.company_name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.PAIDPT.labels.email'
                          )
                        }}</label>
                        <p>
                          <a>{{ fitnessDetailData.email }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.PAIDPT.labels.contact'
                          )
                        }}</label>
                        <p>
                          <a>{{
                            fitnessDetailData.mobile.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.PAIDPT.labels.dateOfUse'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.reservation_start_date }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.PAIDPT.labels.usageTime'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.usage_time }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.PAIDPT.labels.status'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.display_status }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.PAIDPT.labels.Numberofuses'
                          )
                        }}</label>
                        <p>
                          {{
                            fitnessDetailData.usage_count && fitnessDetailData.total_count
                              ? fitnessDetailData.usage_count + '/' + fitnessDetailData.total_count
                              : 0
                          }}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div class="btn-group mt-60">
                    <button
                      type="button"
                      @click="displayFitness = false"
                      class="btn outline btn-mbl"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.toListBtn') }}
                    </button>
                    <button
                      type="button"
                      :disabled="fitnessDetailData.can_edit === 'n'"
                      @click="
                        $router.push({
                          name: 'FitnessReservation',
                          params: {
                            id: fitnessDetailData.id,
                            category: 'PaidPTReservation'
                          }
                        })
                      "
                      :class="fitnessDetailData.can_edit === 'n' ? 'btn outline disable' : 'btn'"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.edit') }}
                    </button>
                  </div>
                </div>
                <!-- My page_reservation management & inquiry_fitness_detail_fitness -->
                <div
                  class="signup-items"
                  v-if="fitnessDetailData.category === 'fitness_center' && displayFitness"
                >
                  <div class="personal-cmnhead flex-heading mbl-vw">
                    <h3 class="flx">
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.FITNESS.title') }}
                      <span class="cmnhead-sub">{{
                        $t(
                          'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.FITNESS.catgoryTitle'
                        )
                      }}</span>
                    </h3>
                    <button
                      type="button"
                      v-if="fitnessDetailData.can_cancel === 'y'"
                      @click="requestCancelFitnessReservation(fitnessDetailData.reservation_id)"
                      :style="{
                        cursor:
                          fitnessDetailData.can_cancel_button_enabled === 'y'
                            ? 'pointer'
                            : 'default'
                      }"
                      :disabled="fitnessDetailData.can_cancel_button_enabled === 'y' ? false : true"
                      :class="
                        fitnessDetailData.can_cancel_button_enabled === 'y'
                          ? 'btn outline outline-red small'
                          : 'btn outline disable small'
                      "
                    >
                      {{
                        $t(
                          `MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.${
                            fitnessDetailData.can_cancel_button_enabled === 'y'
                              ? 'cancel'
                              : 'cancelled'
                          }`
                        )
                      }}
                    </button>
                  </div>
                  <div class="col-row col-form-row">
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.FITNESS.labels.name'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.FITNESS.labels.tenantCompany'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.company_name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.FITNESS.labels.email'
                          )
                        }}</label>
                        <p>
                          <a>{{ fitnessDetailData.email }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.FITNESS.labels.contact'
                          )
                        }}</label>
                        <p>
                          <a>{{
                            fitnessDetailData.mobile.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.FITNESS.labels.dateOfUse'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.reservation_date }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.FITNESS.labels.usageTime'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.start_time }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.FITNESS.labels.totalUsageTime'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.usage_hours }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.FITNESS.labels.seat'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.seat }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.FITNESS.labels.status'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.display_status }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="text-center mt-60">
                    <button
                      type="button"
                      @click="displayFitness = false"
                      class="btn outline btn-mbl"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.toListBtn') }}
                    </button>
                  </div>
                </div>
                <!-- My page_reservation management & inquiry_fitness_details_paid lockers -->
                <div
                  class="signup-items"
                  v-if="fitnessDetailData.category === 'locker' && displayFitness"
                >
                  <div class="personal-cmnhead flex-heading mbl-vw">
                    <h3 class="flx">
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.LOCKER.title')
                      }}<span class="cmnhead-sub">{{
                        $t(
                          'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.LOCKER.catgoryTitle'
                        )
                      }}</span>
                    </h3>
                  </div>
                  <div class="col-row col-form-row">
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.LOCKER.labels.name'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.LOCKER.labels.tenantCompany'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.company_name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.LOCKER.labels.email'
                          )
                        }}</label>
                        <p>
                          <a>{{ fitnessDetailData.email }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.LOCKER.labels.contact'
                          )
                        }}</label>
                        <p>
                          <a>{{
                            fitnessDetailData.mobile.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label
                          >{{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.LOCKER.labels.dateOfUse'
                            )
                          }}
                        </label>
                        <p>
                          {{ fitnessDetailData.start_date }} ~
                          {{ fitnessDetailData.end_date }}
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t(
                            'MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.LOCKER.labels.status'
                          )
                        }}</label>
                        <p>{{ fitnessDetailData.display_status }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="btn-group mt-60">
                    <button
                      type="button"
                      @click="displayFitness = false"
                      class="btn outline btn-mbl"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.toListBtn') }}
                    </button>
                    <button
                      type="button"
                      :disabled="fitnessDetailData.can_edit === 'n'"
                      @click="
                        $router.push({
                          name: 'FitnessReservation',
                          params: {
                            id: fitnessDetailData.id,
                            category: 'PaidLockerReservation'
                          }
                        })
                      "
                      :class="fitnessDetailData.can_edit === 'n' ? 'btn outline disable' : 'btn'"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.edit') }}
                    </button>
                  </div>
                </div>
              </Tabs>
              <Tabs title="refresh">
                <!-- My page_reservation management & inquiry_sleeping room -->
                <p class="tble-sub-hdr" v-if="!isRefreshDetail">
                  {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.total')
                  }}<span>{{ refreshReservationList?.length }}</span
                  >{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.items') }}
                </p>
                <div class="table-wrapper management-table" v-if="!isRefreshDetail">
                  <table class="table">
                    <thead>
                      <tr>
                        <th>
                          {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.tableHeader.no') }}
                        </th>
                        <th>
                          {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.tableHeader.dateOfUse') }}
                        </th>
                        <th>
                          {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.tableHeader.usageTime') }}
                        </th>
                        <th>
                          {{
                            $t(
                              'MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.tableHeader.totalUsageTime'
                            )
                          }}
                        </th>
                        <th>
                          {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.tableHeader.status') }}
                        </th>
                        <th>예약 관리</th>
                        <th>신청 시간</th>
                      </tr>
                    </thead>
                    <tbody v-if="refreshReservationList?.length">
                      <tr
                        class="cursor-point"
                        v-for="(refresh, index) in refreshReservationList"
                        :key="index"
                        @click="requestDetailRefresh(refresh)"
                      >
                        <td>
                          <span class="t-gray">{{ refreshReservationList?.length - index }}</span>
                        </td>
                        <td>
                          {{ refresh.reservation_date }}
                        </td>
                        <td>
                          {{
                            refresh.usage_time.split(':')[0] +
                            ':' +
                            refresh.usage_time.split(':')[1]
                          }}
                        </td>
                        <td>{{ refresh.usage_hours }}</td>
                        <td>
                          <span
                            :class="
                              refresh.status === 'cancelled' || refresh.status === 'rejected'
                                ? 'tag-number t-orange '
                                : refresh.status === 'used'
                                  ? 'tag-number t-gray'
                                  : 'tag-number t-black'
                            "
                            >{{ refresh.display_status }}</span
                          >
                        </td>
                        <td style="display: flex; align-items: center; gap: 10px">
                          <button
                            type="button"
                            @click="requestCancelRefreshReservation(refresh.reservation_id)"
                            :disabled="refresh.can_cancel === 'y' ? false : true"
                            :style="{
                              cursor: refresh.can_cancel === 'y' ? 'pointer' : 'default'
                            }"
                            :class="
                              refresh.can_cancel === 'y'
                                ? 'btn outline outline-red small'
                                : 'btn outline disable small'
                            "
                          >
                            취소
                          </button>
                          <button
                            type="button"
                            @click="
                              $router.push({
                                name: 'SleepingRoomReservationEdit',
                                params: { id: refresh.reservation_id }
                              })
                            "
                            :disabled="refresh.can_cancel === 'y' ? false : true"
                            :style="{
                              cursor: refresh.can_cancel === 'y' ? 'pointer' : 'default'
                            }"
                            :class="
                              refresh.can_cancel === 'y' ? 'btn small' : 'btn outline disable small'
                            "
                          >
                            수정
                          </button>
                        </td>
                        <td>{{ refresh.request_time }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div class="pagination" v-if="!isRefreshDetail">
                  <ul>
                    <li
                      :class="
                        refreshPagination.current_page !== 1
                          ? 'pagination-enable'
                          : 'pagination-disable'
                      "
                    >
                      <a
                        ><img
                          src="@/assets/icons/left-arrow.svg"
                          alt="left"
                          @click="
                            requestRefreshReservationList({
                              limit: this.refreshPagination.pagination_limit,
                              page: 1
                            })
                          "
                      /></a>
                    </li>
                    <li
                      :class="refreshPagination.current_page === index ? 'active' : ''"
                      v-for="index in refreshPagination.total_pages"
                      :key="index"
                    >
                      <a
                        @click="
                          requestRefreshReservationList({
                            limit: this.refreshPagination.pagination_limit,
                            page: index
                          })
                        "
                        >{{ index }}</a
                      >
                    </li>
                    <li
                      :class="
                        refreshPagination.current_page !== refreshPagination.total_pages
                          ? 'pagination-enable'
                          : 'pagination-disable'
                      "
                    >
                      <a
                        ><img
                          src="@/assets/icons/right-arrow.svg"
                          alt="right"
                          @click="
                            requestRefreshReservationList({
                              limit: this.refreshPagination.pagination_limit,
                              page: this.refreshPagination.total_pages
                            })
                          "
                      /></a>
                    </li>
                  </ul>
                </div>
                <!-- My page_reservation management & inquiry_sleeping room_details -->
                <div class="signup-items" v-if="isRefreshDetail && refreshDetailData">
                  <div class="personal-cmnhead flex-heading mbl-vw">
                    <h3>{{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.title') }}</h3>
                    <button
                      v-if="refreshDetailData.can_cancel === 'y'"
                      type="button"
                      @click="requestCancelRefreshReservation(refreshDetailData.reservation_id)"
                      :disabled="refreshDetailData.can_cancel_button_enabled === 'y' ? false : true"
                      :style="{
                        cursor:
                          refreshDetailData.can_cancel_button_enabled === 'y'
                            ? 'pointer'
                            : 'default'
                      }"
                      :class="
                        refreshDetailData.can_cancel_button_enabled === 'y'
                          ? 'btn outline outline-red small'
                          : 'btn outline disable small'
                      "
                    >
                      {{
                        $t(
                          `MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.${
                            refreshDetailData.can_cancel_button_enabled === 'y'
                              ? 'cancel'
                              : 'cancelled'
                          }`
                        )
                      }}
                    </button>
                  </div>
                  <div class="col-row col-form-row">
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.name')
                        }}</label>
                        <p>{{ refreshDetailData.name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.tenantCompany')
                        }}</label>
                        <p>{{ refreshDetailData.company_name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.email')
                        }}</label>
                        <p>
                          <a href="mailto:test1@centropolis.com" target="_blank">{{
                            refreshDetailData.email
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.contact')
                        }}</label>
                        <p>
                          <a href="callto:01000000000" target="_blank">{{
                            refreshDetailData.contact.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.dateOfUse')
                        }}</label>
                        <p>{{ refreshDetailData.reservation_date }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.usageTime')
                        }}</label>
                        <p>
                          {{
                            refreshDetailData.usage_time.split(':')[0] +
                            ':' +
                            refreshDetailData.usage_time.split(':')[1]
                          }}
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.totalUsageTime')
                        }}</label>
                        <p>{{ refreshDetailData.total_usage_time }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.seat')
                        }}</label>
                        <p>{{ refreshDetailData.seat }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('MYPAGE.AMENITYRESERVATIONHISTORY.REFRESH.labels.status')
                        }}</label>
                        <p>{{ refreshDetailData.display_status }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="text-center mt-60">
                    <button
                      type="button"
                      class="btn outline btn-mbl"
                      @click="isRefreshDetail = false"
                    >
                      {{ $t('MYPAGE.AMENITYRESERVATIONHISTORY.FITNESSRESERVATION.toListBtn') }}
                    </button>
                  </div>
                </div>
              </Tabs>
            </TabWrapper>
          </form>
        </div>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.Check`)" @close="isOpen = false">
      <div v-if="errorTitle">
        <h5>{{ errorTitle }}</h5>
        <p v-if="errorMsg">{{ errorMsg }}</p>
      </div>
      <div v-if="!errorTitle">
        <h5 v-if="errorMsg">{{ errorMsg }}</h5>
      </div>
    </SimpleModal>
  </div>
</template>

<script>
import TabWrapper from '@/components/TabWrapper.vue'
import Tabs from '@/components/Tabs.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import AmenitiesService from '../../../services/API/AmenitiesService'
import SimpleModal from '@/components/SimpleModal.vue'
import SleepingRoomReservationList from '../amenities/SleepingRoomReservationList.vue'
import { store } from '@/store/index'
export default {
  name: 'AmenityReservationHistory',
  components: {
    Tabs,
    TabWrapper,
    Breadcrumb,
    SimpleModal,
    SleepingRoomReservationList
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },
  watch: {
    getLangId() {
      this.requestExecutiveLoungeList({ page: 1, limit: 10 })
      this.requestConferenceReservatonList({ page: 1, limit: 10 })
      this.requestFitnessReservationList({ page: 1, limit: 10 })
      this.requestRefreshReservationList({ page: 1, limit: 10 })
      if (this.isExecutiveDetail) {
        this.requestDetailExecutive(this.loungeId)
      }
      if (this.isConferenceDetail) {
        this.requestDetailConference(this.conferenceId)
      }
      if (this.displayFitness) {
        this.requestFitnessDetail(this.fitnessDetail)
      }
      if (this.isRefreshDetail) {
        this.requestDetailRefresh(this.refreshId)
      }
    }
  },
  data() {
    return {
      activeTab: 'executiveLounge',
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'myPage',
          navigate: 'MyPage',
          isChild: 'Home'
        },
        {
          name: 'amenityReservationHistory',
          navigate: '',
          isChild: 'MyPage'
        }
      ],
      isOpen: false,
      errMsg: '',
      errorTitle: '',
      isRefreshDetail: false,
      isExecutiveDetail: false,
      displayFitness: false,
      isConferenceDetail: false,
      executiveDetailData: '',
      refreshDetailData: '',
      fitnessDetailData: '',
      conferenceDetailData: '',
      executiveLoungeList: [],
      fitnessReservationList: [],
      conferenceReservationList: [],
      refreshReservationList: [],
      executivePagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      conferencePagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      fitnessPagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      refreshPagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      loungeId: '',
      refreshId: '',
      conferenceId: '',
      fitnessDetail: null,
      contractType: '',
      contractId: ''
    }
  },
  methods: {
    openFilePicker(el, id) {
      try {
        this.contractType = el
        this.contractId = id
        const input = document.createElement('input')
        input.type = 'file'
        input.accept = '.xlsx, .xls'
        input.addEventListener('change', this.handleFileUpload)
        input.click()
      } catch (err) {
        console.log(err)
      }
    },
    async handleFileUpload(event) {
      try {
        console.log('event.target.files[0]', event.target.files[0])
        var formData = new FormData()
        formData.append('type', this.contractType)
        formData.append('reservation_id', this.contractId)
        formData.append('file_name', event.target.files[0])

        this.AmenitiesService.uploadContract(formData)
          .then((res) => {
            console.log(res)
            if (this.contractType === 'lounge') {
              let index = this.executiveLoungeList.findIndex((el) => el.id === this.contractId)
              this.executiveLoungeList[index].contract_uploaded = 'y'
            } else if (this.contractType === 'conference') {
              let index = this.conferenceReservationList.findIndex(
                (el) => el.conference_id === this.contractId
              )
              this.conferenceReservationList[index].contract_uploaded = 'y'
            }
          })
          .catch((err) => {
            console.log('err', err)
          })
      } catch (err) {
        console.log(err)
      }
    },

    switchTab(tab) {
      try {
        this.activeTab = tab
      } catch (err) {
        console.log(err)
      }
    },
    async requestCancelExecutiveLoungeReservation(id) {
      try {
        this.AmenitiesService.cancelReservationExecutiveLounge({
          executive_reservation_id: id
        })
          .then((res) => {
            this.isOpen = true
            this.errorTitle = res?.title
            this.errorMsg = res?.message || 'Something went wrong'
            // this.executiveDetailData.can_cancel_button_enabled = 'n'
            this.requestDetailExecutive(this.loungeId)
            this.requestExecutiveLoungeList({ page: 1, limit: 10 })
            // this.executiveDetailData.status = "rejected"
          })
          .catch((err) => {
            this.isOpen = true
            const error = err?.response?.data
            this.errorTitle = error?.title
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },
    async requestCancelRefreshReservation(id) {
      if (confirm('Cancel?')) {
        try {
          console.log('id====>>>>', id)
          this.AmenitiesService.cancelReservationRefresh({ reservation_id: id })
            .then((res) => {
              this.isOpen = true
              this.errorTitle = res?.title
              this.errorMsg = res?.message || 'Something went wrong'
              this.requestDetailRefresh(this.refreshId)
              this.requestRefreshReservationList({ page: 1, limit: 10 })
              // this.refreshDetailData.can_cancel_button_enabled = 'n'
              // this.refreshDetailData.status = "rejected"
            })
            .catch((err) => {
              this.isOpen = true
              const error = err?.response?.data
              this.errorTitle = error?.title
              this.errorMsg = error?.message
            })
        } catch (err) {
          console.log(err)
        }
      }
    },
    async requestCancelFitnessReservation(id) {
      try {
        this.AmenitiesService.cancelReservationFitness({ reservation_id: id })
          .then((res) => {
            this.isOpen = true
            this.errorTitle = res?.title
            this.errorMsg = res?.message || 'Something went wrong'
            // this.fitnessDetailData.can_cancel_button_enabled = 'n'
            // this.fitnessDetailData.status = "rejected"
            this.requestFitnessDetail({
              id: this.fitnessDetail.id,
              category: this.fitnessDetail.category
            })
            this.requestFitnessReservationList({ page: 1, limit: 10 })
          })
          .catch((err) => {
            this.isOpen = true
            const error = err?.response?.data
            this.errorTitle = error?.title
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },

    async requestCancelConferenceReservation(id) {
      try {
        this.AmenitiesService.cancelReservationConference({ conference_id: id })
          .then((res) => {
            this.isOpen = true
            this.errorTitle = res?.title
            this.errorMsg = res?.message || 'Something went wrong'
            this.requestDetailConference(this.conferenceId)
            this.requestConferenceReservatonList({ page: 1, limit: 10 })
            // this.conferenceDetailData.can_cancel_button_enabled = 'n'
            // this.conferenceDetailData.status = "Rejected"
          })
          .catch((err) => {
            this.isOpen = true
            const error = err?.response?.data
            this.errorTitle = error?.title
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },
    async requestFitnessDetail(fitness) {
      try {
        // [ 'fitness_center', 'pt', 'gx', 'locker']
        this.fitnessDetail = fitness
        const data = {
          reservation_id: fitness.id || this.fitnessDetail.id,
          reservation_category: fitness.category || this.fitnessDetail.category
        }
        this.displayFitness = true
        if (fitness.category === 'pt') {
          this.AmenitiesService.getPtFitnessDetail(data).then((res) => {
            this.fitnessDetailData = res
          })
        } else if (fitness.category === 'gx') {
          this.AmenitiesService.getGxFitnessDetail(data).then((res) => {
            this.fitnessDetailData = res
          })
        } else if (fitness.category === 'locker') {
          this.AmenitiesService.getLockerFitnessDetail(data).then((res) => {
            this.fitnessDetailData = res
          })
        } else if (fitness.category === 'fitness_center') {
          this.AmenitiesService.getFitnessDetail(data).then((res) => {
            this.fitnessDetailData = res
          })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async requestDetailExecutive(lounge) {
      try {
        this.isExecutiveDetail = true
        this.loungeId = lounge.id || lounge
        console.log('lounge', lounge.id, this.loungeId)
        this.AmenitiesService.getExecutiveLoungeDetail({
          executive_reservation_id: lounge.id || this.loungeId
        }).then((res) => {
          this.executiveDetailData = res
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestDetailRefresh(refresh) {
      try {
        this.isRefreshDetail = true
        this.refreshId = refresh.reservation_id || refresh
        this.AmenitiesService.getRefreshDetail({
          sleeping_reservation_id: refresh.reservation_id || this.refreshId
        }).then((res) => {
          this.refreshDetailData = res
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestDetailConference(conference) {
      try {
        this.isConferenceDetail = true
        this.conferenceId = conference.conference_id || conference
        this.AmenitiesService.getConferencDetail({
          conference_id: conference.conference_id || this.conferenceId
        }).then((res) => {
          this.conferenceDetailData = res
        })
      } catch (err) {
        console.log(err)
      }
    },
    setPagination(data, category) {
      if (category === 'executive') {
        this.executivePagination.current_page = data.current_page
        this.executivePagination.total_pages = data.total_pages
        this.executivePagination.total_records = data.total_records
        this.executivePagination.pagination_limit = data.pagination_limit
      } else if (category === 'conference') {
        this.conferencePagination.current_page = data.current_page
        this.conferencePagination.total_pages = data.total_pages
        this.conferencePagination.total_records = data.total_records
        this.conferencePagination.pagination_limit = data.pagination_limit
      } else if (category === 'fitness') {
        this.fitnessPagination.current_page = data.current_page
        this.fitnessPagination.total_pages = data.total_pages
        this.fitnessPagination.total_records = data.total_records
        this.fitnessPagination.pagination_limit = data.pagination_limit
      } else if (category === 'refresh') {
        this.refreshPagination.current_page = data.current_page
        this.refreshPagination.total_pages = data.total_pages
        this.refreshPagination.total_records = data.total_records
        this.refreshPagination.pagination_limit = data.pagination_limit
      }
    },

    async requestExecutiveLoungeList(data) {
      try {
        this.AmenitiesService.getExecutiveLoungeList(data).then((res) => {
          this.executiveLoungeList = res?.executive_lounge_data
          this.setPagination(res, 'executive')
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestFitnessReservationList(data) {
      try {
        this.AmenitiesService.getFitnessReservationList(data).then((res) => {
          this.fitnessReservationList = res?.inquiry_data
          this.setPagination(res, 'fitness')
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestConferenceReservatonList(data) {
      try {
        this.AmenitiesService.getConferenceReservationList(data).then((res) => {
          this.conferenceReservationList = res?.inquiry_data
          this.setPagination(res, 'conference')
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestRefreshReservationList(data) {
      try {
        this.AmenitiesService.getRefreshList(data).then((res) => {
          this.refreshReservationList = res?.inquiry_data
          this.setPagination(res, 'refresh')
        })
      } catch (err) {
        console.log('err', err)
      }
    }
  },
  created() {
    this.AmenitiesService = new AmenitiesService()
    this.requestExecutiveLoungeList({ page: 1, limit: 10 })
    this.requestFitnessReservationList({ page: 1, limit: 10 })
    this.requestConferenceReservatonList({ page: 1, limit: 10 })
    this.requestRefreshReservationList({ page: 1, limit: 10 })
  }
}
</script>
