<template>
	<view>
		<view class="top">
			<u-subsection :list="list" mode="button" :current="currentSubsection" activeColor="#f56c6c"
				@change="changeSub" fontSize='24'>
			</u-subsection>
		</view>
		<!-- 房屋进度 -->
		<project-progress :node="node" v-show="currentSubsection === 0 "></project-progress>
		<!-- 房屋质量 -->
		<project-quality :node="node" v-show="currentSubsection === 1 "></project-quality>
		<!-- 房屋安全 -->
		<project-safe :node="node" v-show="currentSubsection === 2"></project-safe>
		<!-- 房屋节点 -->
		<project-news :node="node" v-show="currentSubsection === 3"></project-news>
	</view>
</template>

<script>
	export default {
		created() {
			this.node.estateId = uni.getStorageSync('houseId')
			this.node.projectId = uni.getStorageSync('projectId')
			this.node.type = 'private'
		},
		data() {
			return {
				list: ['房屋进度', '房屋质量', '房屋安全', '房屋节点'],
				currentSubsection: 0,
				node: {}
			};
		},
		methods: {
			changeSub(index) {
				this.currentSubsection = index
				console.log(index)
			},
		},
	}
</script>

<style lang="scss" scoped>
</style>
