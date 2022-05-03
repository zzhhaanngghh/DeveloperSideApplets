<template>
	<view class="container">
		<!-- <owner-echart></owner-echart> -->
		<u-modal @cancel="cancelModal" :show="showModal" :title="modalTitle" :content='content' @confirm="confirm"
			:showCancelButton='true'>
		</u-modal>
		<question-echart :all="sumList.totalCount" :wip="sumList.notPassCount" :ip='sumList.passCount'
			:nodeList='sumList.nodeList'>
		</question-echart>
		<right-popup-query-question :show="show" @click="query" :bottomRadios.sync="sortRadios" :topRadios="timeRadios"
			:bottomTitle="bottomTitle"></right-popup-query-question>
		<view class="tab-content">
			<view class="title" @click="()=>show = true">
				<text class="left-tag">{{queryTime}}· {{querySort}} · {{queryPoint}} ></text>
				<text class="right" @click.stop="showM">{{rightTitle}}</text>
			</view>
			<view class="pixs" v-if="progressList.length!=0">
				<u-checkbox-group :showCheckBox="showCheckbox" v-model="checkboxValue" placement="column" size="30">
					<u-checkbox activeColor=" #E62029" :customStyle="{marginBottom: '8px'}"
						v-for="(item, index) in progressList" :key="index" :name="item.faultId" shape="circle">
						<view slot="content">
							<data-checked-item :item="item" :showCheckbox="showCheckbox">
							</data-checked-item>
						</view>
					</u-checkbox>
				</u-checkbox-group>
			</view>
			<!-- 为空数据时候 -->
			<u-empty v-if="progressList.length== 0" text="暂无记录~" icon="/static/nodata.png" marginTop="166rpx"
				width="200rpx" height="131rpx">
			</u-empty>
		</view>
		<!-- 底部栏 -->
		<view class="bottom-line" v-if="showCheckbox">
			<!-- <u-radio-group> -->
			<u-radio @change="changeRadio" label="全选" activeColor="#E62029" size="28rpx"></u-radio>
			<!-- </u-radio-group> -->
			<view class="btns">
				<text class="rm" @click="deleteRecord">删除</text>
				<text class="out" @click="output">导出</text>
			</view>
		</view>
	</view>
</template>

<script>
	import _question from "@/common/question.js"
	import _utils from "@/common/_utils.js"
	import _public from "@/common/public.js"
	import _constant from "@/common/constant.js"
	//下面是演示数据，您的项目不需要引用，数据需要您从服务器自行获取
	export default {
		name: "project-quality",
		props: {
			node: Object
		},
		data() {
			return {
				sumList: {},
				bottomTitle: '分类筛选',
				queryTime: '',
				queryPoint: '',
				querySort: '',
				showPicker: false,
				timeRadios: [],
				sortRadios: [],
				show: false,
				showCheckbox: false,
				checkboxValue: [],
				rightTitle: '导出',
			};
		},
		beforeMount() {
			this.init()
		},
		methods: {
			changeRadio(item) {
				if (item) {
					let tempIds = []
					for (let i = 0; i < this.progressList.length; i++) {
						tempIds.push(this.progressList[i].key)
					}
					this.checkboxValue = tempIds
				} else {
					this.checkboxValue = []
				}
			},
			output() {
				if (this.checkboxValue.length) {
					this.modalTitle = '导出记录'
					this.content = '是否确认导出记录'
					this.showModal = true
					uni.$showMsg('导出失败')
				} else {
					uni.$showMsg('请选择导出项')
					return
				}
			},
			showM() {
				if (this.rightTitle === '导出') {
					return
				}
				this.rightTitle = this.rightTitle === '取消' ? '导出' : '取消'
				this.showCheckbox = this.rightTitle === '取消'
			},
			getSrc(ids) {
				let idArray = ids.split(',')
				let id = idArray[0]
				if ((typeof id) != undefined && id != '') {
					let _src = uni.$http.baseURL + '/file/download?fileId=' + id
					return _src
				}
			},
			async init() {
				console.log('init')
				this.timeRadios = _utils.backTimeArray()
				let para = {}
				para.estateId = this.node.estateId
				if (this.node.type == 'public') {
					para.id = await _constant.getConstentPartId('地产信息')
				} else {
					para.id = await _constant.getConstentPartId('房产信息')
				}
				const data = await _public.getSelectNode(para)
				if (data.length != 0) {
					this.sortRadios = _utils.tranferNode(data);
				}
				//TODO:初始化数据
				//获取进度列表，得到数组并将每个数组的imag[0],拼接成新的图片
				let _params = {}
				this.queryTime = this.timeRadios[0].text
				this.queryPoint = this.sortRadios[0].text
				this.querySort = '整改前'
				_params.statusList = [1, 3, 4, 11]
				_params.queryEndTime = this.timeRadios[0].time.queryEndTime
				_params.queryStartTime = this.timeRadios[0].time.queryStartTime
				_params.rootPartId = this.sortRadios[0].rootPartId
				_params.estateId = this.node.estateId
				this.paramsData = _params
				this.fectchQuestion(_params)
				let _push_form = {}
				_push_form.estateId = this.node.estateId
				_push_form.rootPartId = this.sortRadios[0].rootPartId
				_push_form.issuesType = 2
				this.sumList = await _question.getQuestionEchart(_push_form)
			},
			query(data) {
				let _params = {}
				_params.queryEndTime = data[0].time.queryEndTime
				_params.queryStartTime = data[0].time.queryStartTime
				_params.rootPartId = data[1].rootPartId
				this.queryTime = data[0].text
				this.queryPoint = data[1].text
				this.querySort = data[2].text
				if (data[2].sort == 1) {
					_params.statusList = [1, 3, 4, 11]
				} else if (data[2].sort == 2) {
					_params.statusList = [2]
				} else {
					_params.statusList = [2, 1, 3, 4, 11]
				}
				_params.estateId = this.node.estateId
				this.fectchQuestion(_params)
				this.show = false
				console.log(data)
			},
			async fectchQuestion(para) {
				let _push_form = {}
				_push_form.rootPartId = para.rootPartId
				_push_form.estateId = para.estateId
				_push_form.statusList = para.statusList
				_push_form.issuesType = 2
				_push_form.queryEndTime = para.queryEndTime
				_push_form.queryStartTime = para.queryStartTime
				this.progressList = await _question.getQuestionList(_push_form)
			},
		}
	}
</script>

<style lang="scss" scoped>
	.charts-box {
		width: 100%;
		height: 300rpx;
	}

	.container {
		padding: 20rpx 30rpx;

		.tab-content {
			background-color: #FFFFFF;
			margin-top: 20rpx;
			border-radius: 20rpx;
			border: 1rpx solid #efefef;
			padding: 30rpx;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
		}
	}

	.title {
		margin-top: 20rpx;
		display: flex;
		flex-direction: row;
		justify-content: space-around;
		align-items: center;

		.left-tag {
			display: inline-flex;
		}

		.right {
			margin-left: 60rpx;
			display: inline-block;
			text-align: center;
			position: relative;
			height: 56rpx;
			line-height: 56rpx;
			width: 120rpx;
			background: #FFFFFF;
			border: 1rpx solid #E62029;
			border-radius: 28rpx;
			color: #E62029;
			font-size: 24rpx;
		}
	}

	.pixs {
		display: flex;
		flex-wrap: wrap;
	}
</style>
